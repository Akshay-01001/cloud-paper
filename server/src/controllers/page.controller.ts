import { and, asc, eq, inArray, isNull, max } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { documentsTable } from "../schema/document.js";
import { documentPagesTable } from "../schema/documentPage.js";
import { buildPageTree } from "../utils/page.js";
import {
    createPageSchema,
    deletePageParamsSchema,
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

        const pages = await db
            .select(pageFields)
            .from(documentPagesTable)
            .where(
                and(
                    eq(documentPagesTable.docId, docId),
                    eq(documentPagesTable.isDeleted, false),
                ),
            )
            .orderBy(asc(documentPagesTable.pageNumber));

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

            if (parentPageId) {
                const [parentPage] = await tx
                    .select({ id: documentPagesTable.id })
                    .from(documentPagesTable)
                    .where(
                        and(
                            eq(documentPagesTable.id, parentPageId),
                            eq(documentPagesTable.docId, docId),
                            eq(documentPagesTable.isDeleted, false),
                        ),
                    );
                if (!parentPage) {
                    return { error: "Parent page not found." };
                }
            }

            const [{ lastNumber }] = await tx
                .select({ lastNumber: max(documentPagesTable.pageNumber) })
                .from(documentPagesTable)
                .where(
                    and(
                        eq(documentPagesTable.docId, docId),
                        eq(documentPagesTable.isDeleted, false),
                        parentPageId
                            ? eq(documentPagesTable.parentPageId, parentPageId)
                            : isNull(documentPagesTable.parentPageId),
                    ),
                );

            const [page] = await tx
                .insert(documentPagesTable)
                .values({
                    docId,
                    title,
                    parentPageId,
                    pageNumber: (lastNumber ?? 0) + 1,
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

        const { error, value } = validateBody(deletePageParamsSchema, {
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

            const pages = await tx
                .select({
                    id: documentPagesTable.id,
                    parentPageId: documentPagesTable.parentPageId,
                })
                .from(documentPagesTable)
                .where(
                    and(
                        eq(documentPagesTable.docId, docId),
                        eq(documentPagesTable.isDeleted, false),
                    ),
                );

            if (!pages.some((page) => page.id === pageId)) {
                return { status: 404, error: "Page not found." };
            }

            const deletedPageIds = [pageId];
            for (const id of deletedPageIds) {
                const subPages = pages.filter(
                    (page) => page.parentPageId === id,
                );
                deletedPageIds.push(...subPages.map((page) => page.id));
            }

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
