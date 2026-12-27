import { and, eq } from "drizzle-orm";
import type { NextFunction, Request, Response } from "express";
import { db } from "../config/db.js";
import { documentsTable } from "../schema/document.js";
import {
    documentMembersTable,
    DocumentPermission,
} from "../schema/documentMember.js";
import { docParamsSchema } from "../validations/document.validation.js";
import { validateBody } from "../validations/validate.js";

declare global {
    namespace Express {
        interface Request {
            docId?: string;
            docAccess?: DocAccess;
        }
    }
}

export type DocAccess = DocumentPermission | "owner";

/**
 * Allows only users with the needed access to the document, and sets `req.docId` and `req.docAccess`.
 * The owner has full access. Nobody can edit a locked document.
 * Use it after `requireAuth`, on routes with a `:docId` param.
 * @param needed - The access the route needs: "read", "edit" or "owner".
 * @returns The middleware.
 */
export function requireDocAccess(needed: DocAccess) {
    return async (
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> => {
        try {
            if (!req.userId) {
                res.status(401).json({ error: "Unauthorized." });
                return;
            }

            const { error, value } = validateBody(docParamsSchema, {
                docId: req.params.docId,
            });
            if (error) {
                res.status(400).json({ error });
                return;
            }

            const [document] = await db
                .select({
                    ownerId: documentsTable.ownerId,
                    isLocked: documentsTable.isLocked,
                    permission: documentMembersTable.permission,
                })
                .from(documentsTable)
                .leftJoin(
                    documentMembersTable,
                    and(
                        eq(documentMembersTable.docId, documentsTable.id),
                        eq(documentMembersTable.userId, req.userId),
                    ),
                )
                .where(
                    and(
                        eq(documentsTable.id, value.docId),
                        eq(documentsTable.isDeleted, false),
                    ),
                )
                .limit(1);

            const isOwner = document?.ownerId === req.userId;
            if (!isOwner && !document?.permission) {
                res.status(404).json({ error: "Document not found." });
                return;
            }

            if (!isOwner && needed === "owner") {
                res.status(403).json({
                    error: "Only the document owner can do this.",
                });
                return;
            }

            if (
                !isOwner &&
                needed === DocumentPermission.edit &&
                document.permission !== DocumentPermission.edit
            ) {
                res.status(403).json({
                    error: "You only have read-only access to this document.",
                });
                return;
            }

            if (needed === DocumentPermission.edit && document.isLocked) {
                res.status(423).json({
                    error: "This document is locked. The owner must unlock it before it can be edited.",
                });
                return;
            }

            req.docId = value.docId;
            req.docAccess = isOwner
                ? "owner"
                : (document.permission ?? undefined);
            next();
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to check document access." });
        }
    };
}
