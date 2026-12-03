import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Types } from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { SessionModel } from "@/models/session.model";
import { UserModel } from "@/models/user.model";
import { SESSION_COOKIE, hashToken, verifySessionToken } from "./session";

const LAST_USED_UPDATE_MS = 60 * 60 * 1000;

export type CurrentSession = { session_id: string; user_id: string };

export type CurrentUser = {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
};

/**
 * Updates a session's `last_used_at`, at most once an hour so page views don't write to the database every time.
 * @param sessionId The session to update.
 * @param lastUsedAt When the session was last marked as used.
 * @returns Nothing once the update (if any) is done.
 */
async function markSessionUsed(
    sessionId: Types.ObjectId,
    lastUsedAt: Date | null,
): Promise<void> {
    const msSinceLastUse = Date.now() - (lastUsedAt?.getTime() ?? 0);
    if (msSinceLastUse < LAST_USED_UPDATE_MS) return;

    await SessionModel.updateOne(
        { _id: sessionId },
        { $set: { last_used_at: new Date() } },
    );
}

/**
 * Finds the current request's session. The cookie's JWT must be valid and its hash must
 * match an unexpired session record, so deleted sessions stop working at once.
 * Cached per request.
 * @returns The session and user ids, or `null` if the visitor isn't logged in.
 */
export const getSession = cache(async (): Promise<CurrentSession | null> => {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    const payload = await verifySessionToken(token);
    if (!token || !payload) return null;

    await connectDB();
    const session = await SessionModel.findOne({
        token_hash: hashToken(token),
        user_id: payload.user_id,
        expires_at: { $gt: new Date() },
    });
    if (!session) return null;

    await markSessionUsed(session._id, session.last_used_at);

    return { session_id: session._id.toString(), user_id: payload.user_id };
});

/**
 * Requires a logged-in visitor. Cached per request.
 * @returns The current session; redirects to `/login` if there is none.
 */
export const verifySession = cache(async (): Promise<CurrentSession> => {
    const session = await getSession();
    if (!session) redirect("/login");
    return session;
});

/**
 * Loads the logged-in user, with only the fields pages may show. Cached per request.
 * @returns The current user; redirects to `/login` if not logged in or the user no longer exists.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser> => {
    const { user_id } = await verifySession();

    await connectDB();
    const user = await UserModel.findById(user_id).lean();
    if (!user) redirect("/login");

    return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        avatar: user.avatar ?? null,
    };
});
