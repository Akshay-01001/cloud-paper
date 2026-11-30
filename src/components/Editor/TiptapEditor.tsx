"use client";

import { useState } from "react";
import { EditorContent } from "@tiptap/react";
import type { HocuspocusProvider } from "@hocuspocus/provider";
import type * as Y from "yjs";
import { useDocumentEditor } from "../../hooks/useEditor";
import { useCollaboration } from "../../hooks/useCollaboration";
import type { CollaborationUser } from "../../lib/extensions";

const COLORS = ["#f97316", "#22c55e", "#3b82f6", "#a855f7", "#ec4899"];

function randomUser(): CollaborationUser {
    const id = Math.floor(Math.random() * 1000);
    return { name: `Guest ${id}`, color: COLORS[id % COLORS.length] };
}

export default function TiptapEditor({ documentId }: { documentId: string }) {
    const { ydoc, provider, status } = useCollaboration(documentId);
    const [user] = useState(randomUser);

    return (
        <div className="h-full w-full flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
                {user.name} · {status}
            </p>
            {ydoc && provider ? (
                <CollaborativeEditor
                    ydoc={ydoc}
                    provider={provider}
                    user={user}
                />
            ) : (
                <div className="min-h-64 rounded-lg border border-border" />
            )}
        </div>
    );
}

function CollaborativeEditor({
    ydoc,
    provider,
    user,
}: {
    ydoc: Y.Doc;
    provider: HocuspocusProvider;
    user: CollaborationUser;
}) {
    const editor = useDocumentEditor({
        ydoc,
        provider,
        user,
        placeholder: "Start writing…",
    });
    return <EditorContent editor={editor} />;
}
