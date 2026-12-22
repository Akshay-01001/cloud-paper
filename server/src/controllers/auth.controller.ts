import { eq } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { AuthProvider, usersTable, type User } from "../schema/user.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { createSession } from "../utils/session.js";
import {
    loginSchema,
    registerSchema,
    validateBody,
} from "../validations/auth.validation.js";

function serializeUser(user: User) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        provider: user.provider,
        avatar: user.avatar,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
}

export async function credentialRegister(req: Request, res: Response) {
    try {
        const { error, value } = validateBody(registerSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const [existingUser] = await db
            .select({ id: usersTable.id })
            .from(usersTable)
            .where(eq(usersTable.email, value.email))
            .limit(1);

        if (existingUser) {
            res.status(409).json({
                error: "An account with this email already exists.",
            });
            return;
        }

        const hashedPassword = await hashPassword(value.password);
        const [user] = await db
            .insert(usersTable)
            .values({
                name: value.name,
                email: value.email,
                password: hashedPassword,
                provider: AuthProvider.email,
            })
            .returning();

        await createSession(req, res, user.id);

        res.status(201).json({ user: serializeUser(user) });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Something went wrong.";
        res.status(500).json({ error: message });
    }
}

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

        if (!user || user.provider !== AuthProvider.email || !user.password) {
            res.status(401).json({ error: "Invalid email or password." });
            return;
        }

        const isValid = await verifyPassword(value.password, user.password);
        if (!isValid) {
            res.status(401).json({ error: "Invalid email or password." });
            return;
        }

        await createSession(req, res, user.id);

        res.status(200).json({ user: serializeUser(user) });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Failed to log in.";
        res.status(500).json({ error: message });
    }
}
