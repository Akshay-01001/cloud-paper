import { Server } from "@hocuspocus/server";

const server = new Server({
    port: 3001,
    async onConnect({ documentName }) {
        console.log(`connected to ${documentName}`);
    },
});

await server.listen();
