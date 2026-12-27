import { useEffect, useMemo } from "react";
import { useEditor } from "@tiptap/react";
import {
    createExtensions,
    type CreateExtensionsOptions,
} from "../utils/extensions";

type UseDocumentEditorOptions = CreateExtensionsOptions & {
    content?: string;
    editable?: boolean;
};

/**
 * Creates the text editor for a document.
 * @param options - The document, connection, user, and whether it can be edited.
 * @returns The editor.
 */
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

    const editor = useEditor(
        {
            extensions,
            content: ydoc ? undefined : content,
            editable,
            editorProps: {
                attributes: {
                    class: "tiptap shrink-0 grow px-6 py-6 leading-7 text-ink focus:outline-none",
                },
            },
        },
        [ydoc, provider],
    );

    useEffect(() => {
        editor?.setEditable(editable);
    }, [editor, editable]);

    return editor;
}
