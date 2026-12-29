import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
});

pool.on("error", (err) => console.error("Database connection lost:", err));

export const db = drizzle(pool);

/**
 * Checks that the database is reachable.
 * @returns Nothing.
 */
export async function connectDB(): Promise<void> {
    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL is not set in collab-server/.env");
    }

    await pool.query("SELECT 1");
}
