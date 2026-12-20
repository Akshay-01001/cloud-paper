import mongoose from "mongoose";

export async function connectDB(): Promise<typeof mongoose> {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not set in server/.env");
    }

    return mongoose.connect(uri, { maxPoolSize: 10 });
}
