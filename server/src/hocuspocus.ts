import "dotenv/config";
import { Server } from "@hocuspocus/server";

const port = Number(process.env.COLLAB_PORT) || 1234;

const server = new Server({
    port,
    async onConnect({ documentName }) {
        console.log(`Connected to document: ${documentName}`);
    },
});

await server.listen();
console.log(`Hocuspocus server listening on ws://localhost:${port}`);
