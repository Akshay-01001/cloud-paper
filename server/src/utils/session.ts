import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { sessionsTable } from "../schema/session.js";

const SESSION_COOKIE = "CP_TOKEN";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Hashes a session token so the raw value is never stored.
 * @param token - Raw session token.
 * @returns The SHA-256 hash as hex.
 */
function hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}

/**
 * Finds the user who owns the request's session cookie.
 * @param req - Express request.
 * @returns The user id, or null if the session is missing or expired.
 */
export async function getSessionUserId(req: Request): Promise<string | null> {
    const token = req.cookies[SESSION_COOKIE];
    if (typeof token !== "string") {
        return null;
    }

    const [session] = await db
        .select({ userId: sessionsTable.userId })
        .from(sessionsTable)
        .where(
            and(
                eq(sessionsTable.tokenHash, hashToken(token)),
                gt(sessionsTable.expiresAt, new Date()),
            ),
        )
        .limit(1);

    return session?.userId ?? null;
}

/**
 * Saves a new session and sets its cookie on the response.
 * @param req - Express request.
 * @param res - Express response.
 * @param userId - The user to log in.
 * @returns Nothing.
 */
export async function createSession(
    req: Request,
    res: Response,
    userId: string,
): Promise<void> {
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

    await db.insert(sessionsTable).values({
        userId,
        tokenHash: hashToken(token),
        userAgent: req.get("user-agent"),
        ip: req.ip,
        expiresAt,
    });

    res.cookie(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        expires: expiresAt,
    });
}
