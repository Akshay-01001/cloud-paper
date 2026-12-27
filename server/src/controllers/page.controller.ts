import { and, asc, eq, inArray } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { documentsTable } from "../schema/document.js";
import {
    documentPagesTable,
    type NewDocumentPage,
} from "../schema/documentPage.js";
import {
    buildPageTree,
    getNextPageNumber,
    getPageBranchIds,
} from "../utils/page.js";
import {
    createPageSchema,
    pageParamsSchema,
    reorderPagesSchema,
    updatePageSchema,
} from "../validations/page.validation.js";
import { validateBody } from "../validations/validate.js";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export const pageFields = {
    id: documentPagesTable.id,
    docId: documentPagesTable.docId,
    title: documentPagesTable.title,
    pageNumber: documentPagesTable.pageNumber,
    parentPageId: documentPagesTable.parentPageId,
    pageType: documentPagesTable.pageType,
    createdBy: documentPagesTable.createdBy,
    createdAt: documentPagesTable.createdAt,
    updatedAt: documentPagesTable.updatedAt,
};

/**
 * Finds a document and locks it, so its pages change one request at a time.
 * @param tx - The open transaction.
 * @param docId - The document id.
 * @returns The document's page count, or undefined if not found.
 */
async function lockDocument(tx: Transaction, docId: string) {
    const [document] = await tx
        .select({ totalPages: documentsTable.totalPages })
        .from(documentsTable)
        .where(
            and(
                eq(documentsTable.id, docId),
                eq(documentsTable.isDeleted, false),
            ),
        )
        .for("update");

    return document;
}

/**
 * Loads the pages of a document that are not deleted, in order.
 * @param client - The database, or an open transaction.
 * @param docId - The document id.
 * @returns The pages.
 */
function findPages(client: typeof db | Transaction, docId: string) {
    return client
        .select(pageFields)
        .from(documentPagesTable)
        .where(
            and(
                eq(documentPagesTable.docId, docId),
                eq(documentPagesTable.isDeleted, false),
            ),
        )
        .orderBy(asc(documentPagesTable.pageNumber));
}

/**
 * Returns a document's pages in order, with sub-pages nested inside their parent.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function getPages(req: Request, res: Response) {
    try {
        const { docId } = req;
        if (!docId) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        const pages = await findPages(db, docId);
        res.status(200).json({ pages: buildPageTree(pages) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch pages." });
    }
}

/**
 * Adds a page, or a sub-page when `parentPageId` is given.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function createPage(req: Request, res: Response) {
    try {
        const { userId, docId } = req;
        if (!userId || !docId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const { error, value } = validateBody(createPageSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const { title, parentPageId } = value;

        const result = await db.transaction(async (tx) => {
            const document = await lockDocument(tx, docId);
            if (!document) {
                return { error: "Document not found." };
            }

            const pages = await findPages(tx, docId);
            if (parentPageId && !pages.some((p) => p.id === parentPageId)) {
                return { error: "Parent page not found." };
            }

            const [page] = await tx
                .insert(documentPagesTable)
                .values({
                    docId,
                    title,
                    parentPageId,
                    pageNumber: getNextPageNumber(pages, parentPageId),
                    createdBy: userId,
                })
                .returning(pageFields);

            await tx
                .update(documentsTable)
                .set({ totalPages: document.totalPages + 1 })
                .where(eq(documentsTable.id, docId));

            return { page };
        });

        if (result.error) {
            res.status(404).json({ error: result.error });
            return;
        }

        res.status(201).json({ page: result.page });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to create page." });
    }
}

/**
 * Updates a page's title or type, or moves it under another page.
 * A moved page goes last and keeps its sub-pages.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function updatePage(req: Request, res: Response) {
    try {
        const { docId } = req;
        if (!docId) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        const params = validateBody(pageParamsSchema, {
            pageId: req.params.pageId,
        });
        if (params.error) {
            res.status(400).json({ error: params.error });
            return;
        }

        const { error, value } = validateBody(updatePageSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const { pageId } = params.value;
        const { title, pageType, parentPageId } = value;

        const result = await db.transaction(async (tx) => {
            const document = await lockDocument(tx, docId);
            if (!document) {
                return { status: 404, error: "Document not found." };
            }

            const pages = await findPages(tx, docId);
            const currentPage = pages.find((page) => page.id === pageId);
            if (!currentPage) {
                return { status: 404, error: "Page not found." };
            }

            const updates: Partial<NewDocumentPage> = {
                title,
                pageType,
                parentPageId,
            };

            if (
                parentPageId !== undefined &&
                parentPageId !== currentPage.parentPageId
            ) {
                if (parentPageId && !pages.some((p) => p.id === parentPageId)) {
                    return { status: 404, error: "Parent page not found." };
                }
                if (
                    parentPageId &&
                    getPageBranchIds(pages, pageId).includes(parentPageId)
                ) {
                    return {
                        status: 400,
                        error: "A page cannot be moved into itself or its sub-pages.",
                    };
                }
                updates.pageNumber = getNextPageNumber(pages, parentPageId);
            }

            const [page] = await tx
                .update(documentPagesTable)
                .set(updates)
                .where(eq(documentPagesTable.id, pageId))
                .returning(pageFields);

            return { page };
        });

        if (result.error) {
            res.status(result.status).json({ error: result.error });
            return;
        }

        res.status(200).json({ page: result.page });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to update page." });
    }
}

/**
 * Sets the order of all pages under one parent, or of all root pages.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function reorderPages(req: Request, res: Response) {
    try {
        const { docId } = req;
        if (!docId) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        const { error, value } = validateBody(reorderPagesSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const { parentPageId, pageIds } = value;

        const result = await db.transaction(async (tx) => {
            const document = await lockDocument(tx, docId);
            if (!document) {
                return { status: 404, error: "Document not found." };
            }

            const pages = await findPages(tx, docId);
            const siblings = pages.filter(
                (page) => page.parentPageId === parentPageId,
            );
            if (
                siblings.length !== pageIds.length ||
                !siblings.every((page) => pageIds.includes(page.id))
            ) {
                return {
                    status: 409,
                    error: "The page list has changed. Reload and try again.",
                };
            }

            for (const [index, pageId] of pageIds.entries()) {
                await tx
                    .update(documentPagesTable)
                    .set({ pageNumber: index + 1 })
                    .where(eq(documentPagesTable.id, pageId));
            }

            return { pages: await findPages(tx, docId) };
        });

        if (result.error) {
            res.status(result.status).json({ error: result.error });
            return;
        }

        res.status(200).json({ pages: buildPageTree(result.pages ?? []) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to reorder pages." });
    }
}

/**
 * Deletes a page together with all of its sub-pages.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function deletePage(req: Request, res: Response) {
    try {
        const { userId, docId } = req;
        if (!userId || !docId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const { error, value } = validateBody(pageParamsSchema, {
            pageId: req.params.pageId,
        });
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const { pageId } = value;

        const result = await db.transaction(async (tx) => {
            const document = await lockDocument(tx, docId);
            if (!document) {
                return { status: 404, error: "Document not found." };
            }

            const pages = await findPages(tx, docId);
            if (!pages.some((page) => page.id === pageId)) {
                return { status: 404, error: "Page not found." };
            }

            const deletedPageIds = getPageBranchIds(pages, pageId);
            const remainingPages = pages.length - deletedPageIds.length;
            if (remainingPages === 0) {
                return {
                    status: 409,
                    error: "A document must have at least one page.",
                };
            }

            await tx
                .update(documentPagesTable)
                .set({
                    isDeleted: true,
                    deletedBy: userId,
                    deletedAt: new Date(),
                })
                .where(inArray(documentPagesTable.id, deletedPageIds));

            await tx
                .update(documentsTable)
                .set({ totalPages: remainingPages })
                .where(eq(documentsTable.id, docId));

            return { deletedPageIds };
        });

        if (result.error) {
            res.status(result.status).json({ error: result.error });
            return;
        }

        res.status(200).json({ deletedPageIds: result.deletedPageIds });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete page." });
    }
}
