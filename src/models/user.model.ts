import "server-only";

import mongoose, { type HydratedDocument, type Model } from "mongoose";

export const LOGIN_TYPES = ["credentials", "google"] as const;
export type LoginType = (typeof LOGIN_TYPES)[number];

export type User = {
    name: string;
    email: string;
    password_hash?: string | null;
    login_type: LoginType;
    provider_id: string | null;
    avatar: string | null;
    avatar_key: string | null;
    email_verified_at: Date | null;
    last_login_at: Date | null;
    created_at: Date;
    updated_at: Date;
};

/**
 * Mongoose `required` rule for `password_hash`: only credentials accounts need a password.
 * @this The user document being validated.
 * @returns `true` when the user logs in with email and password.
 */
function needsPassword(this: { login_type: LoginType }): boolean {
    return this.login_type === "credentials";
}

const userSchema = new mongoose.Schema<User>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        password_hash: {
            type: String,
            select: false,
            required: needsPassword,
        },
        login_type: {
            type: String,
            enum: LOGIN_TYPES,
            required: true,
            default: "credentials",
        },
        provider_id: { type: String, default: null },
        avatar: { type: String, default: null },
        avatar_key: { type: String, default: null },
        email_verified_at: { type: Date, default: null },
        last_login_at: { type: Date, default: null },
    },
    { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export type UserDocument = HydratedDocument<User>;

export const UserModel =
    (mongoose.models.User as Model<User> | undefined) ??
    mongoose.model<User>("User", userSchema);
