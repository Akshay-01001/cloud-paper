import mongoose, {
    Schema,
    type HydratedDocument,
    type Model,
    type Types,
} from "mongoose";

export interface ISession {
    userId: Types.ObjectId;
    tokenHash: string;
    userAgent?: string | null;
    ip?: string | null;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

export const sessionSchema = new Schema<ISession>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        tokenHash: {
            type: String,
            required: true,
            unique: true,
        },
        userAgent: {
            type: String,
            default: null,
        },
        ip: {
            type: String,
            default: null,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
    },
    { timestamps: true },
);

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type SessionDocument = HydratedDocument<ISession>;

export const SessionModel =
    (mongoose.models.Session as Model<ISession> | undefined) ??
    mongoose.model<ISession>("Session", sessionSchema);

export default SessionModel;
