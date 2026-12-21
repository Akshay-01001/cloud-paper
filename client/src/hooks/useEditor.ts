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
                    class: "tiptap min-h-[520px] rounded-2xl border border-border bg-surface px-6 py-8 sm:px-10 sm:py-10 leading-7 text-ink shadow-xs focus:outline-none focus:ring-2 focus:ring-ring/40",
                },
            },
        },
        [ydoc, provider],
    );
}
