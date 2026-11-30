import { useEffect, useState } from "react";
import * as Y from "yjs";
import { HocuspocusProvider } from "@hocuspocus/provider";
import { IndexeddbPersistence } from "y-indexeddb";

const HOCUSPOCUS_URL =
    process.env.NEXT_PUBLIC_HOCUSPOCUS_URL ?? "ws://localhost:1234";

type Collaboration = { ydoc: Y.Doc; provider: HocuspocusProvider };

export function useCollaboration(documentId: string) {
    const [collab, setCollab] = useState<Collaboration | null>(null);
    const [status, setStatus] = useState("connecting");

    useEffect(() => {
        const ydoc = new Y.Doc();
        const local = new IndexeddbPersistence(
            `cloud-paper:${documentId}`,
            ydoc,
        );
        const provider = new HocuspocusProvider({
            url: HOCUSPOCUS_URL,
            name: documentId,
            document: ydoc,
            onStatus: ({ status }) => setStatus(status),
        });

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCollab({ ydoc, provider });

        return () => {
            provider.destroy();
            void local.destroy();
            ydoc.destroy();
            setCollab(null);
        };
    }, [documentId]);

    return { ...collab, status };
}
