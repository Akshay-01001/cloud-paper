import "server-only";

import { createHash, randomUUID } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import { connectDB } from "@/lib/db/mongodb";
import { SessionModel } from "@/models/session.model";

export const SESSION_COOKIE = "session";

const DAY_MS = 24 * 60 * 60 * 1000;
const REMEMBER_ME_MS = 30 * DAY_MS;
const DEFAULT_SESSION_MS = DAY_MS;

export type SessionPayload = { user_id: string };

type NameRule = [pattern: RegExp, name: string];

const BROWSER_RULES: NameRule[] = [
    [/Edg\//, "Edge"],
    [/OPR\//, "Opera"],
    [/Firefox\//, "Firefox"],
    [/Chrome\//, "Chrome"],
    [/Safari\//, "Safari"],
];

const OS_RULES: NameRule[] = [
    [/Windows/, "Windows"],
    [/iPhone|iPad/, "iOS"],
    [/Android/, "Android"],
    [/Mac OS X/, "macOS"],
    [/Linux/, "Linux"],
];

/**
 * Reads `SESSION_SECRET` and turns it into the key jose signs with.
 * @returns The secret as bytes.
 * @throws If `SESSION_SECRET` is not set.
 */
function getSecretKey(): Uint8Array {
    const secret = process.env.SESSION_SECRET;
    if (!secret) {
        throw new Error("SESSION_SECRET is not set. Add it to .env.local.");
    }
    return new TextEncoder().encode(secret);
}

/**
 * Hashes a session token with SHA-256, so the database never holds the raw token.
 * @param token The raw session token from the cookie.
 * @returns The hex hash stored as `token_hash`.
 */
export function hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}

/**
 * Signs a session JWT. A random `jti` makes every token unique, even two logins in the same second.
 * @param payload The data to put in the token.
 * @param expiresAt When the token stops being valid.
 * @returns The signed JWT string.
 */
async function signSessionToken(
    payload: SessionPayload,
    expiresAt: Date,
): Promise<string> {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setJti(randomUUID())
        .setIssuedAt()
        .setExpirationTime(expiresAt)
        .sign(getSecretKey());
}

/**
 * Checks a session JWT's signature and expiry.
 * @param token The token from the cookie, if any.
 * @returns The token's payload, or `null` if it is missing, forged or expired.
 */
export async function verifySessionToken(
    token: string | undefined,
): Promise<SessionPayload | null> {
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, getSecretKey(), {
            algorithms: ["HS256"],
        });
        if (typeof payload.user_id !== "string") return null;
        return { user_id: payload.user_id };
    } catch {
        return null;
    }
}

/**
 * Returns the name of the first rule whose pattern matches. Order matters:
 * Edge's user agent also contains "Chrome", and an iPhone's also contains "Mac OS X".
 * @param userAgent The browser's user-agent header.
 * @param rules Patterns to try, most specific first.
 * @param fallback The name to use when nothing matches.
 * @returns The matched name, or the fallback.
 */
function matchName(
    userAgent: string,
    rules: NameRule[],
    fallback: string,
): string {
    const match = rules.find(([pattern]) => pattern.test(userAgent));
    return match ? match[1] : fallback;
}

/**
 * Builds a readable device name such as "Chrome on macOS".
 * @param userAgent The browser's user-agent header.
 * @returns The browser and operating system names.
 */
function getDeviceName(userAgent: string): string {
    const browser = matchName(userAgent, BROWSER_RULES, "Unknown browser");
    const os = matchName(userAgent, OS_RULES, "Unknown OS");
    return `${browser} on ${os}`;
}

/**
 * Reads the user agent and IP address of the current request.
 * @returns The user agent and IP, each `null` when the request doesn't include it.
 */
async function getClientInfo(): Promise<{
    userAgent: string | null;
    ip: string | null;
}> {
    const headerList = await headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    const firstForwardedIp = forwardedFor?.split(",")[0]?.trim();

    return {
        userAgent: headerList.get("user-agent"),
        ip: firstForwardedIp || headerList.get("x-real-ip"),
    };
}

/**
 * Logs a user in on this device: saves a session record and sets the session cookie.
 * @param userId The logged-in user's id.
 * @param rememberMe `true` keeps the session for 30 days; `false` ends it when the browser closes (1 day at most).
 * @returns Nothing once the session is saved and the cookie is set.
 */
export async function createSession(
    userId: string,
    rememberMe: boolean,
): Promise<void> {
    const lifetimeMs = rememberMe ? REMEMBER_ME_MS : DEFAULT_SESSION_MS;
    const expiresAt = new Date(Date.now() + lifetimeMs);
    const token = await signSessionToken({ user_id: userId }, expiresAt);
    const { userAgent, ip } = await getClientInfo();

    await connectDB();
    await SessionModel.create({
        user_id: userId,
        token_hash: hashToken(token),
        device_name: userAgent ? getDeviceName(userAgent) : null,
        user_agent: userAgent,
        ip,
        expires_at: expiresAt,
        last_used_at: new Date(),
    });

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: rememberMe ? expiresAt : undefined,
    });
}

/**
 * Logs out this device: deletes its session record and clears the cookie.
 * @returns Nothing once the session is gone.
 */
export async function deleteSession(): Promise<void> {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;

    if (token) {
        await connectDB();
        await SessionModel.deleteOne({ token_hash: hashToken(token) });
    }

    cookieStore.delete(SESSION_COOKIE);
}

/**
 * Logs a user out of every device, e.g. after a password change.
 * @param userId The user whose sessions to delete.
 * @returns Nothing once all their sessions are deleted.
 */
export async function deleteAllSessions(userId: string): Promise<void> {
    await connectDB();
    await SessionModel.deleteMany({ user_id: userId });
}
