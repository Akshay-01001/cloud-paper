import "server-only";

import mongoose, {
    type HydratedDocument,
    type Model,
    type Types,
} from "mongoose";

export type Session = {
    user_id: Types.ObjectId;
    token_hash: string;
    device_name: string | null;
    user_agent: string | null;
    ip: string | null;
    expires_at: Date;
    last_used_at: Date | null;
    created_at: Date;
    updated_at: Date;
};

const sessionSchema = new mongoose.Schema<Session>(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        token_hash: { type: String, required: true },
        device_name: { type: String, default: null },
        user_agent: { type: String, default: null },
        ip: { type: String, default: null },
        expires_at: { type: Date, required: true },
        last_used_at: { type: Date, default: null },
    },
    { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export type SessionDocument = HydratedDocument<Session>;

export const SessionModel =
    (mongoose.models.Session as Model<Session> | undefined) ??
    mongoose.model<Session>("Session", sessionSchema);
