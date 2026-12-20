import { useMemo } from "react";
import { useEditor } from "@tiptap/react";
import {
    createExtensions,
    type CreateExtensionsOptions,
} from "../utils/extensions";

type UseDocumentEditorOptions = CreateExtensionsOptions & {
    content?: string;
    editable?: boolean;
};

export function useDocumentEditor({
    content = "",
    editable = true,
    ydoc,
    provider,
    user,
    placeholder,
}: UseDocumentEditorOptions = {}) {
    const extensions = useMemo(
        () => createExtensions({ ydoc, provider, user, placeholder }),
        [ydoc, provider, user, placeholder],
    );

    return useEditor(
        {
            extensions,
            content: ydoc ? undefined : content,
            editable,
            editorProps: {
                attributes: {
                    class: "tiptap min-h-64 rounded-lg border border-border bg-card p-4 leading-7 focus:outline-none focus:ring-2 focus:ring-ring",
                },
            },
        },
        [ydoc, provider],
    );
}
