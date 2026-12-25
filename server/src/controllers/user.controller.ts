import { eq } from "drizzle-orm";
import type { Request, Response } from "express";
import { db } from "../config/db.js";
import { usersTable, type NewUser } from "../schema/user.js";
import { serializeUser } from "../utils/user.js";
import { updateUserSchema } from "../validations/user.validation.js";
import { validateBody } from "../validations/validate.js";

export async function getUser(req: Request, res: Response) {
    try {
        if (!req.userId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, req.userId))
            .limit(1);

        if (!user) {
            res.status(404).json({ error: "User not found." });
            return;
        }

        res.status(200).json({ user: serializeUser(user) });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Failed to fetch user.";
        res.status(500).json({ error: message });
    }
}

export async function updateUser(req: Request, res: Response) {
    try {
        if (!req.userId) {
            res.status(401).json({ error: "Unauthorized." });
            return;
        }

        const { error, value } = validateBody(updateUserSchema, req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }

        const updates: Partial<Pick<NewUser, "name" | "avatar">> = {};
        if (value.name !== undefined) {
            updates.name = value.name;
        }
        if (value.avatar !== undefined) {
            updates.avatar = value.avatar;
        }

        const [updatedUser] = await db
            .update(usersTable)
            .set(updates)
            .where(eq(usersTable.id, req.userId))
            .returning();

        if (!updatedUser) {
            res.status(404).json({ error: "User not found." });
            return;
        }

        res.status(200).json({ user: serializeUser(updatedUser) });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Failed to update user.";
        res.status(500).json({ error: message });
    }
}
