import type { Extensions } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
    TextStyle,
    Color,
    FontSize,
    FontFamily,
} from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import { TaskList, TaskItem } from "@tiptap/extension-list";
import { Placeholder } from "@tiptap/extensions";
import Collaboration from "@tiptap/extension-collaboration";
import CollaborationCaret from "@tiptap/extension-collaboration-caret";
import type { HocuspocusProvider } from "@hocuspocus/provider";
import type * as Y from "yjs";

export type CollaborationUser = {
    name: string;
    color: string;
};

export type CreateExtensionsOptions = {
    /** Shared Yjs document. When set, the editor content comes from Yjs, not the `content` option. */
    ydoc?: Y.Doc | null;
    /** Hocuspocus provider. With `user`, it shows other people's cursors. */
    provider?: HocuspocusProvider | null;
    /** The current user's name and cursor color, shown to collaborators. */
    user?: CollaborationUser | null;
    placeholder?: string;
};

export function createExtensions({
    ydoc = null,
    provider = null,
    user = null,
    placeholder = "Start writing…",
}: CreateExtensionsOptions = {}): Extensions {
    const extensions: Extensions = [
        StarterKit.configure({
            heading: { levels: [1, 2, 3] },
            link: { openOnClick: false, autolink: true },
            // Yjs keeps its own undo history; StarterKit's would conflict with it.
            undoRedo: ydoc ? false : undefined,
        }),

        // Text styling. Color, FontSize and FontFamily all store their values on TextStyle.
        TextStyle,
        Color,
        FontSize,
        FontFamily,
        Highlight.configure({ multicolor: true }),
        TextAlign.configure({ types: ["heading", "paragraph"] }),

        Image,
        TableKit.configure({ table: { resizable: true } }),
        TaskList,
        TaskItem.configure({ nested: true }),

        Placeholder.configure({ placeholder }),
    ];

    if (ydoc) {
        extensions.push(Collaboration.configure({ document: ydoc }));

        if (provider && user) {
            extensions.push(CollaborationCaret.configure({ provider, user }));
        }
    }

    return extensions;
}
