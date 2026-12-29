import "dotenv/config";
import { Server } from "@hocuspocus/server";
import { authenticate, type CollabContext } from "./auth.js";
import { connectDB } from "./config/db.js";

const port = Number(process.env.PORT) || 1234;

/**
 * Creates the error that rejects a connection. It has no message, so Hocuspocus doesn't log it.
 * @param reason - The reason sent to the client.
 * @returns The error to throw.
 */
function rejectConnection(reason: string): Error {
    return Object.assign(new Error(), { reason });
}

const server = new Server<CollabContext>({
    port,
    quiet: true,

    async onAuthenticate({ documentName, requestHeaders, connectionConfig }) {
        let access;
        try {
            access = await authenticate(documentName, requestHeaders);
        } catch (err) {
            console.error("Failed to check access:", err);
            throw rejectConnection("server-error");
        }

        if (!access) {
            throw rejectConnection("access-denied");
        }

        connectionConfig.readOnly = access.readOnly;
        return access.context;
    },
});

try {
    await connectDB();
    await server.listen();
    console.log(`Collab server listening on ws://localhost:${port}`);
} catch (err) {
    console.error("Failed to start collab server:", err);
    process.exit(1);
}
