import { createHash } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { db } from "./config/db.js";
import {
    documentMembersTable,
    documentPagesTable,
    documentsTable,
    sessionsTable,
} from "./schema/tables.js";

const SESSION_COOKIE = "CP_TOKEN";
const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type CollabContext = {
    userId: string;
    docId: string;
};

export type CollabAccess = {
    context: CollabContext;
    readOnly: boolean;
};

/**
 * Reads the session token from a Cookie header.
 * @param cookieHeader - The request's Cookie header.
 * @returns The session token, or null if there is none.
 */
function getSessionToken(cookieHeader: string | null): string | null {
    for (const part of cookieHeader?.split(";") ?? []) {
        const [name, ...value] = part.trim().split("=");
        if (name === SESSION_COOKIE) {
            return value.join("=") || null;
        }
    }
    return null;
}

/**
 * Finds the user who owns a session token, the same way the API server does.
 * @param token - Raw session token.
 * @returns The user id, or null if the session is missing or expired.
 */
async function findSessionUserId(token: string): Promise<string | null> {
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const [session] = await db
        .select({ userId: sessionsTable.userId })
        .from(sessionsTable)
        .where(
            and(
                eq(sessionsTable.tokenHash, tokenHash),
                gt(sessionsTable.expiresAt, new Date()),
            ),
        )
        .limit(1);

    return session?.userId ?? null;
}

/**
 * Finds what a user may do with a page.
 * Readers and anyone on a locked document only get to read.
 * @param pageId - The page being opened.
 * @param userId - The user opening it.
 * @returns The page's document and whether it is read-only, or null if the user can't open it.
 */
async function findPageAccess(pageId: string, userId: string) {
    const [page] = await db
        .select({
            docId: documentsTable.id,
            ownerId: documentsTable.ownerId,
            isLocked: documentsTable.isLocked,
            permission: documentMembersTable.permission,
        })
        .from(documentPagesTable)
        .innerJoin(
            documentsTable,
            eq(documentsTable.id, documentPagesTable.docId),
        )
        .leftJoin(
            documentMembersTable,
            and(
                eq(documentMembersTable.docId, documentsTable.id),
                eq(documentMembersTable.userId, userId),
            ),
        )
        .where(
            and(
                eq(documentPagesTable.id, pageId),
                eq(documentPagesTable.isDeleted, false),
                eq(documentsTable.isDeleted, false),
            ),
        )
        .limit(1);

    const isOwner = page?.ownerId === userId;
    if (!page || (!isOwner && !page.permission)) {
        return null;
    }

    const canEdit = isOwner || page.permission === "edit";
    return { docId: page.docId, readOnly: !canEdit || page.isLocked };
}

/**
 * Checks who is connecting and what they may do with the page.
 * @param pageId - The page being opened.
 * @param headers - The WebSocket request headers.
 * @returns The user, document and read-only flag, or null if access is denied.
 */
export async function authenticate(
    pageId: string,
    headers: Headers,
): Promise<CollabAccess | null> {
    const clientUrl = process.env.CLIENT_URL ?? "http://localhost:5173";
    if (headers.get("origin") !== clientUrl || !UUID_PATTERN.test(pageId)) {
        return null;
    }

    const token = getSessionToken(headers.get("cookie"));
    const userId = token ? await findSessionUserId(token) : null;
    if (!userId) {
        return null;
    }

    const page = await findPageAccess(pageId, userId);
    if (!page) {
        return null;
    }

    return {
        context: { userId, docId: page.docId },
        readOnly: page.readOnly,
    };
}
