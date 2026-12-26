import type { NextFunction, Request, Response } from "express";
import { getSessionUserId } from "../utils/session.js";

declare global {
    namespace Express {
        interface Request {
            userId?: string;
        }
    }
}

/**
 * Allows only logged-in users and sets `req.userId`.
 * @param req - Express request.
 * @param res - Express response.
 * @param next - Express next function.
 * @returns Nothing.
 */
export async function requireAuth(
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> {
    try {
        const userId = await getSessionUserId(req);
        if (!userId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        req.userId = userId;
        next();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to authenticate request." });
    }
}
