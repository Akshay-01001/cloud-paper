import { and, count, desc, eq } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { documentsTable } from "../schema/document.js";
import { documentPagesTable } from "../schema/documentPage.js";
import {
    createDocumentSchema,
    listDocumentsSchema,
    updateDocumentSchema,
} from "../validations/document.validation.js";
import { validateBody } from "../validations/validate.js";
import { pageFields } from "./page.controller.js";

const DOCS_PER_PAGE = 5;

const documentFields = {
    id: documentsTable.id,
    title: documentsTable.title,
    totalPages: documentsTable.totalPages,
    ownerId: documentsTable.ownerId,
    isPrivate: documentsTable.isPrivate,
    isLocked: documentsTable.isLocked,
    createdAt: documentsTable.createdAt,
    updatedAt: documentsTable.updatedAt,
};

/**
 * Creates a document with one "Untitled" page, owned by the logged-in user.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function createDocument(req: Request, res: Response) {
    try {
        const { userId } = req;
        if (!userId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const { error, value } = validateBody(createDocumentSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const result = await db.transaction(async (tx) => {
            const [document] = await tx
                .insert(documentsTable)
                .values({ title: value.title, totalPages: 1, ownerId: userId })
                .returning(documentFields);

            const [page] = await tx
                .insert(documentPagesTable)
                .values({
                    docId: document.id,
                    title: "Untitled",
                    pageNumber: 1,
                    createdBy: userId,
                })
                .returning(pageFields);

            return { document, page };
        });

        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to create document." });
    }
}

/**
 * Returns one page of the logged-in user's documents, newest first.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function getDocuments(req: Request, res: Response) {
    try {
        if (!req.userId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const { error, value } = validateBody(listDocumentsSchema, {
            page: req.query.page,
        });
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const ownDocuments = and(
            eq(documentsTable.ownerId, req.userId),
            eq(documentsTable.isDeleted, false),
        );

        const documents = await db
            .select(documentFields)
            .from(documentsTable)
            .where(ownDocuments)
            .orderBy(desc(documentsTable.createdAt), desc(documentsTable.id))
            .limit(DOCS_PER_PAGE)
            .offset((value.page - 1) * DOCS_PER_PAGE);

        const [{ total }] = await db
            .select({ total: count() })
            .from(documentsTable)
            .where(ownDocuments);

        res.status(200).json({
            documents,
            pagination: {
                page: value.page,
                limit: DOCS_PER_PAGE,
                total,
                totalPages: Math.ceil(total / DOCS_PER_PAGE),
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch documents." });
    }
}

/**
 * Returns one document and the user's access to it.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function getDocument(req: Request, res: Response) {
    try {
        const { docId } = req;
        if (!docId) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        const [document] = await db
            .select(documentFields)
            .from(documentsTable)
            .where(
                and(
                    eq(documentsTable.id, docId),
                    eq(documentsTable.isDeleted, false),
                ),
            );
        if (!document) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        res.status(200).json({ document, access: req.docAccess });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch document." });
    }
}

/**
 * Renames a document.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function updateDocument(req: Request, res: Response) {
    try {
        const { docId } = req;
        if (!docId) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        const { error, value } = validateBody(updateDocumentSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const [document] = await db
            .update(documentsTable)
            .set({ title: value.title })
            .where(
                and(
                    eq(documentsTable.id, docId),
                    eq(documentsTable.isDeleted, false),
                ),
            )
            .returning(documentFields);
        if (!document) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        res.status(200).json({ document });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to update document." });
    }
}

/**
 * Marks a document as deleted.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function deleteDocument(req: Request, res: Response) {
    try {
        const { docId } = req;
        if (!docId) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        const [document] = await db
            .update(documentsTable)
            .set({
                isDeleted: true,
                deletedBy: req.userId,
                deletedAt: new Date(),
            })
            .where(
                and(
                    eq(documentsTable.id, docId),
                    eq(documentsTable.isDeleted, false),
                ),
            )
            .returning({ id: documentsTable.id });
        if (!document) {
            res.status(404).json({ error: "Document not found." });
            return;
        }

        res.status(200).json({ deletedDocId: document.id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete document." });
    }
}

/**
 * Creates the handler that locks or unlocks a document.
 * @param isLocked - True to lock the document, false to unlock it.
 * @returns The Express handler.
 */
export function setDocumentLock(isLocked: boolean) {
    return async (req: Request, res: Response) => {
        try {
            const { docId } = req;
            if (!docId) {
                res.status(404).json({ error: "Document not found." });
                return;
            }

            const [document] = await db
                .update(documentsTable)
                .set({ isLocked })
                .where(
                    and(
                        eq(documentsTable.id, docId),
                        eq(documentsTable.isDeleted, false),
                    ),
                )
                .returning(documentFields);
            if (!document) {
                res.status(404).json({ error: "Document not found." });
                return;
            }

            res.status(200).json({ document });
        } catch (err) {
            console.error(err);
            res.status(500).json({
                error: `Failed to ${isLocked ? "lock" : "unlock"} document.`,
            });
        }
    };
}
