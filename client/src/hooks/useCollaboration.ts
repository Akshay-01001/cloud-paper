import { useEffect, useRef, useState } from "react";
import { HocuspocusProvider } from "@hocuspocus/provider";
import * as Y from "yjs";

const HOCUSPOCUS_URL =
    import.meta.env.VITE_HOCUSPOCUS_URL ?? "ws://localhost:1234";

type Collaboration = {
    ydoc: Y.Doc;
    provider: HocuspocusProvider;
};

/**
 * Connects to a shared document.
 * Opened documents stay in memory, so switching pages keeps their text.
 * @param documentId - The document to open.
 * @returns The document, its connection, and the connection status.
 */
export function useCollaboration(documentId: string) {
    const openDocs = useRef(new Map<string, Y.Doc>());
    const [collab, setCollab] = useState<Collaboration | null>(null);
    const [status, setStatus] = useState("connecting");

    useEffect(() => {
        const ydoc = openDocs.current.get(documentId) ?? new Y.Doc();
        openDocs.current.set(documentId, ydoc);
        const provider = new HocuspocusProvider({
            url: HOCUSPOCUS_URL,
            name: documentId,
            document: ydoc,
            onStatus: ({ status: nextStatus }) => setStatus(nextStatus),
        });

        setCollab({ ydoc, provider });

        return () => {
            provider.destroy();
            setCollab(null);
        };
    }, [documentId]);

    return {
        ydoc: collab?.ydoc ?? null,
        provider: collab?.provider ?? null,
        status,
    };
}
