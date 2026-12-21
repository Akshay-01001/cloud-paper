import { useState } from "react";
import type { HocuspocusProvider } from "@hocuspocus/provider";
import { EditorContent } from "@tiptap/react";
import type * as Y from "yjs";
import { EditorToolbar } from "@/components/Editor/toolbar/EditorToolbar";
import { useCollaboration } from "../../hooks/useCollaboration";
import { useDocumentEditor } from "../../hooks/useEditor";
import { theme } from "../../theme";
import type { CollaborationUser } from "../../utils/extensions";

const COLORS = Object.values(theme.palette.avatars);

function createGuestUser(): CollaborationUser {
    const id = Math.floor(Math.random() * 1000);
    return { name: `Guest ${id}`, color: COLORS[id % COLORS.length] };
}

export default function Editor({
    documentId = "demo",
}: {
    documentId?: string;
}) {
    const { ydoc, provider, status } = useCollaboration(documentId);
    const [user] = useState(createGuestUser);

    return (
        <div className="flex w-full flex-col gap-3">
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
                <div className="flex flex-col gap-4">
                    <div
                        className="h-11 w-full rounded-xl border border-border bg-surface"
                        aria-hidden="true"
                    />
                    <div className="min-h-[520px] rounded-2xl border border-border bg-surface" />
                </div>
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

    return (
        <div className="flex flex-col gap-4">
            <EditorToolbar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}
