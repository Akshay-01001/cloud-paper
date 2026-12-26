import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../schema/schema.js";

const connectionString = process.env.DATABASE_URL;

export const pool = new Pool({
    connectionString,
    max: 10,
});

pool.on("error", (err) => console.error("Database connection lost:", err));

export const db = drizzle(pool, { schema });

export async function connectDB(): Promise<void> {
    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL is not set in server/.env");
    }

    await pool.query("SELECT 1");
}
