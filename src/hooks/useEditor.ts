import { useEditor } from "@tiptap/react";
import {
    createExtensions,
    type CreateExtensionsOptions,
} from "../lib/extensions";

type EditorOptions = CreateExtensionsOptions & {
    /** Initial HTML. Ignored when `ydoc` is set, because the content then comes from Yjs. */
    content?: string;
    editable?: boolean;
};

export function useDocumentEditor({
    content,
    editable = true,
    ...extensionOptions
}: EditorOptions = {}) {
    const { ydoc, provider } = extensionOptions;

    return useEditor(
        {
            extensions: createExtensions(extensionOptions),
            content: ydoc ? undefined : content,
            editable,
            // Render only in the browser, so the server HTML and client HTML don't mismatch.
            immediatelyRender: false,
            editorProps: {
                attributes: {
                    class: "tiptap min-h-64 rounded-lg border border-border p-4 leading-7 focus:outline-none focus:ring-2 focus:ring-ring",
                },
            },
        },
        // Rebuild the editor when it's connected to a different document or provider.
        [ydoc, provider],
    );
}
