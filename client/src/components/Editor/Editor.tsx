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
    editable = true,
}: {
    documentId?: string;
    editable?: boolean;
}) {
    const { ydoc, provider, status } = useCollaboration(documentId);
    const [user] = useState(createGuestUser);

    return (
        <div className="flex h-full flex-col bg-surface">
            {ydoc && provider ? (
                <CollaborativeEditor
                    key={ydoc.guid}
                    ydoc={ydoc}
                    provider={provider}
                    user={user}
                    editable={editable}
                />
            ) : (
                <div className="flex-1" />
            )}
            <p className="shrink-0 border-t border-border px-4 py-1.5 text-xs text-ink-muted">
                {user.name} · {status}
            </p>
        </div>
    );
}

function CollaborativeEditor({
    ydoc,
    provider,
    user,
    editable,
}: {
    ydoc: Y.Doc;
    provider: HocuspocusProvider;
    user: CollaborationUser;
    editable: boolean;
}) {
    const editor = useDocumentEditor({
        ydoc,
        provider,
        user,
        placeholder: "Start writing…",
        editable,
    });

    return (
        <>
            {editable && <EditorToolbar editor={editor} />}
            <EditorContent
                editor={editor}
                className="flex min-h-0 flex-1 flex-col overflow-y-auto"
            />
        </>
    );
}
