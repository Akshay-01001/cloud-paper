import { useEffect, useState } from "react";
import { HocuspocusProvider } from "@hocuspocus/provider";
import * as Y from "yjs";

const HOCUSPOCUS_URL =
    import.meta.env.VITE_HOCUSPOCUS_URL ?? "ws://localhost:1234";

type Collaboration = {
    ydoc: Y.Doc;
    provider: HocuspocusProvider;
};

export function useCollaboration(documentId: string) {
    const [collab, setCollab] = useState<Collaboration | null>(null);
    const [status, setStatus] = useState("connecting");

    useEffect(() => {
        const ydoc = new Y.Doc();
        const provider = new HocuspocusProvider({
            url: HOCUSPOCUS_URL,
            name: documentId,
            document: ydoc,
            onStatus: ({ status: nextStatus }) => setStatus(nextStatus),
        });

        setCollab({ ydoc, provider });

        return () => {
            provider.destroy();
            ydoc.destroy();
            setCollab(null);
        };
    }, [documentId]);

    return {
        ydoc: collab?.ydoc ?? null,
        provider: collab?.provider ?? null,
        status,
    };
}
