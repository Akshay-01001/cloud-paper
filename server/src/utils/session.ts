import { randomUUID } from "node:crypto";
import bcrypt from "bcrypt";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";
import { sessionsTable } from "../schema/session.js";

export const SESSION_COOKIE = "session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const TOKEN_HASH_ROUNDS = 10;

function getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is not set in server/.env");
    }
    return secret;
}

export async function hashToken(token: string): Promise<string> {
    return bcrypt.hash(token, TOKEN_HASH_ROUNDS);
}

export function signJwtToken(userId: string): string {
    return jwt.sign({ userId }, getJwtSecret(), {
        expiresIn: "7d",
        jwtid: randomUUID(),
    });
}

export async function createSession(
    req: Request,
    res: Response,
    userId: string,
): Promise<void> {
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    const token = signJwtToken(userId);
    const tokenHash = await hashToken(token);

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
