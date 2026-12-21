import type { Request, Response } from "express";
import {
    AuthProvider,
    UserModel,
    type UserDocument,
} from "../models/user.model.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { createSession } from "../utils/session.js";
import {
    loginSchema,
    registerSchema,
    validateBody,
} from "../validations/auth.validation.js";

function serializeUser(user: UserDocument) {
    return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        provider: user.provider,
        avatar: user.avatar,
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

        const existingUser = await UserModel.findOne({ email: value.email });
        if (existingUser) {
            res.status(409).json({
                error: "An account with this email already exists.",
            });
            return;
        }

        const hashedPassword = await hashPassword(value.password);
        const user = await UserModel.create({
            name: value.name,
            email: value.email,
            password: hashedPassword,
            provider: AuthProvider.email,
        });

        await createSession(req, res, user._id.toString());

        res.status(201).json({ user: serializeUser(user) });
    } catch (err) {
        const isDuplicateEmail =
            typeof err === "object" &&
            err !== null &&
            "code" in err &&
            err.code === 11000;
        if (isDuplicateEmail) {
            res.status(409).json({
                error: "An account with this email already exists.",
            });
            return;
        }

        const message =
            err instanceof Error ? err.message : "Failed to register user.";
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

        const user = await UserModel.findOne({ email: value.email }).select(
            "+password",
        );
        if (!user || user.provider !== AuthProvider.email || !user.password) {
            res.status(401).json({ error: "Invalid email or password." });
            return;
        }

        const isValid = await verifyPassword(value.password, user.password);
        if (!isValid) {
            res.status(401).json({ error: "Invalid email or password." });
            return;
        }

        await createSession(req, res, user._id.toString());

        res.status(200).json({ user: serializeUser(user) });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Failed to log in.";
        res.status(500).json({ error: message });
    }
}
