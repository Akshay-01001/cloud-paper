import mongoose, { Schema, type HydratedDocument, type Model } from "mongoose";

export const AuthProvider = {
    email: "email",
    google: "google",
} as const;

export type AuthProvider = (typeof AuthProvider)[keyof typeof AuthProvider];

export interface IUser {
    name: string;
    email: string;
    password?: string;
    provider: AuthProvider;
    providerId?: string | null;
    avatar: string;
    createdAt: Date;
    updatedAt: Date;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmailProvider(this: IUser): boolean {
    return this.provider === AuthProvider.email;
}

export const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: [true, "Name is required."],
            trim: true,
            minlength: [2, "Name must be at least 2 characters."],
            maxlength: [50, "Name must be 50 characters or fewer."],
        },
        email: {
            type: String,
            required: [true, "Email is required."],
            unique: true,
            trim: true,
            lowercase: true,
            match: [EMAIL_REGEX, "Enter a valid email address."],
        },
        password: {
            type: String,
            select: false,
            required: [
                isEmailProvider,
                "Password is required when using email provider.",
            ],
        },
        provider: {
            type: String,
            enum: {
                values: Object.values(AuthProvider),
                message: "{VALUE} is not a supported auth provider.",
            },
            required: [true, "Auth provider is required."],
            default: AuthProvider.email,
        },
        providerId: {
            type: String,
            trim: true,
            default: null,
        },
        avatar: {
            type: String,
            trim: true,
            default: "",
        },
    },
    { timestamps: true },
);

export type UserDocument = HydratedDocument<IUser>;

export const UserModel =
    (mongoose.models.User as Model<IUser> | undefined) ??
    mongoose.model<IUser>("User", userSchema);

export default UserModel;
