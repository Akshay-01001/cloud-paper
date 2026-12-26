import type { NextFunction, Request, Response } from "express";

/**
 * Logs unexpected errors and sends a safe message to the client.
 * @param err - The error thrown by a route or middleware.
 * @param _req - Express request.
 * @param res - Express response.
 * @param next - Express next function, used when the response already started.
 * @returns Nothing.
 */
export function errorHandler(
    err: { status?: number },
    _req: Request,
    res: Response,
    next: NextFunction,
): void {
    if (res.headersSent) {
        next(err);
        return;
    }

    const status = err?.status ?? 500;
    if (status >= 400 && status < 500) {
        res.status(status).json({ error: "Invalid request." });
        return;
    }

    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
}
