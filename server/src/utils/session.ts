import { createHash, randomUUID } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";
import { sessionsTable } from "../schema/session.js";

export const SESSION_COOKIE = "CP_TOKEN";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is not set in server/.env");
    }
    return secret;
}

export function hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}

export function signJwtToken(userId: string): string {
    return jwt.sign({ userId }, getJwtSecret(), {
        expiresIn: "7d",
        jwtid: randomUUID(),
    });
}

export function extractSessionToken(req: Request): string | null {
    const cookieToken = req.cookies?.[SESSION_COOKIE];
    return typeof cookieToken === "string" && cookieToken ? cookieToken : null;
}

export async function verifySessionToken(
    token: string,
): Promise<string | null> {
    if (!token) {
        return null;
    }

    const tokenHash = hashToken(token);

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

export async function createSession(
    req: Request,
    res: Response,
    userId: string,
): Promise<void> {
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    const token = signJwtToken(userId);
    const tokenHash = hashToken(token);

    await db.insert(sessionsTable).values({
        userId,
        tokenHash,
        userAgent: req.get("user-agent") ?? null,
        ip: req.ip ?? null,
        expiresAt,
    });

    res.cookie(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: expiresAt,
    });
}
