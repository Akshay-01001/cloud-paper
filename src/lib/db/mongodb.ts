import mongoose from "mongoose";

const globalForMongoose = globalThis as typeof globalThis & {
    _mongoose?: Promise<typeof mongoose>;
};

/**
 * Opens a connection to MongoDB on first use, then reuses it. The connection lives on
 * `globalThis` so hot reload doesn't open a new one, and a failed attempt is retried next call.
 * @returns The connected mongoose instance.
 * @throws If `MONGODB_URI` is not set or the connection fails.
 */
export function connectDB(): Promise<typeof mongoose> {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not set. Add it to .env.local.");
    }

    if (!globalForMongoose._mongoose) {
        globalForMongoose._mongoose = mongoose
            .connect(uri, { bufferCommands: false, maxPoolSize: 10 })
            .catch((error: unknown) => {
                globalForMongoose._mongoose = undefined;
                throw error;
            });
    }

    return globalForMongoose._mongoose;
}
