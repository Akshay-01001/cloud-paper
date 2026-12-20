import type { HocuspocusProvider } from "@hocuspocus/provider";
import Collaboration from "@tiptap/extension-collaboration";
import CollaborationCaret from "@tiptap/extension-collaboration-caret";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import {
    Color,
    FontFamily,
    FontSize,
    TextStyle,
} from "@tiptap/extension-text-style";
import { Placeholder } from "@tiptap/extensions";
import type { Extensions } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type * as Y from "yjs";

export type CollaborationUser = {
    name: string;
    color: string;
};

export type CreateExtensionsOptions = {
    ydoc?: Y.Doc | null;
    provider?: HocuspocusProvider | null;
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
            undoRedo: ydoc ? false : undefined,
        }),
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
