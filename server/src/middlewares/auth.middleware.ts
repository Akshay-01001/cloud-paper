import type { NextFunction, Request, Response } from "express";
import { extractSessionToken, verifySessionToken } from "../utils/session.js";

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

declare global {
    namespace Express {
        interface Request {
            userId?: string;
        }
    }
}

export async function requireAuth(
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> {
    try {
        const token = extractSessionToken(req);
        if (!token) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const userId = await verifySessionToken(token);
        if (!userId || !UUID_REGEX.test(userId)) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        req.userId = userId;
        return next();
    } catch (err) {
        const message =
            err instanceof Error
                ? err.message
                : "Failed to authenticate request.";
        res.status(500).json({ error: message });
    }
}
