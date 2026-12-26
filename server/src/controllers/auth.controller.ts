import { eq } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { usersTable } from "../schema/user.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { createSession } from "../utils/session.js";
import { serializeUser } from "../utils/user.js";
import { loginSchema, registerSchema } from "../validations/auth.validation.js";
import { validateBody } from "../validations/validate.js";

/**
 * Creates an account and logs the user in.
 * @param req - Express request with name, email and password.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function credentialRegister(req: Request, res: Response) {
    try {
        const { error, value } = validateBody(registerSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const password = await hashPassword(value.password);
        const [user] = await db
            .insert(usersTable)
            .values({ name: value.name, email: value.email, password })
            .onConflictDoNothing({ target: usersTable.email })
            .returning();

        if (!user) {
            res.status(409).json({
                error: "An account with this email already exists.",
            });
            return;
        }

        await createSession(req, res, user.id);
        res.status(201).json({ user: serializeUser(user) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to register." });
    }
}

/**
 * Logs a user in with email and password.
 * @param req - Express request with email and password.
 * @param res - Express response.
 * @returns Nothing.
 */
export async function credentialLogin(req: Request, res: Response) {
    try {
        const { error, value } = validateBody(loginSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.email, value.email))
            .limit(1);

        const isValid =
            user?.password &&
            (await verifyPassword(value.password, user.password));
        if (!isValid) {
            res.status(401).json({ error: "Invalid email or password." });
            return;
        }

        await createSession(req, res, user.id);
        res.status(200).json({ user: serializeUser(user) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to log in." });
    }
}
