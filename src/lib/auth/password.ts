import "server-only";

import bcrypt from "bcryptjs";

const BCRYPT_ROUNDS = 12;

const DUMMY_HASH =
    "$2b$12$MyL49lQOVq6qNBNVV/9WEOd6G5vQ3103RO.yiKALMeA4elxo3gVb6";

/**
 * Hashes a plain password with bcrypt before it is stored.
 * @param password The plain password from the form.
 * @returns The bcrypt hash to save as `password_hash`.
 */
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Checks a plain password against a stored hash.
 * When there is no hash (unknown email or a Google account) it still runs a bcrypt
 * compare against a dummy hash, so the response time doesn't reveal whether the account exists.
 * @param password The plain password from the form.
 * @param passwordHash The stored hash, or `null` if there is none.
 * @returns `true` only when a real hash exists and the password matches it.
 */
export async function verifyPassword(
    password: string,
    passwordHash: string | null | undefined,
): Promise<boolean> {
    if (!passwordHash) {
        await bcrypt.compare(password, DUMMY_HASH);
        return false;
    }
    return bcrypt.compare(password, passwordHash);
}
