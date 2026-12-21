import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import {
    Bold,
    Italic,
    List,
    ListOrdered,
    ListTodo,
    MessageSquarePlus,
    Redo2,
    Sparkles,
    Underline,
    Undo2,
} from "lucide-react";
import { ColorHighlightMenu } from "@/components/Editor/toolbar/ColorHighlightMenu";
import { InsertMenu } from "@/components/Editor/toolbar/InsertMenu";
import { LinkMenu } from "@/components/Editor/toolbar/LinkMenu";
import {
    TextStyleMenu,
    type ActiveTextStyle,
} from "@/components/Editor/toolbar/TextStyleMenu";
import { ToolbarButton } from "@/components/Editor/toolbar/ToolbarButton";
import { Separator } from "@/components/ui/separator";

type EditorToolbarProps = {
    editor: Editor | null;
};

type ToolbarState = {
    canUndo: boolean;
    canRedo: boolean;
    activeStyle: ActiveTextStyle;
    isBold: boolean;
    isItalic: boolean;
    isUnderline: boolean;
    isLink: boolean;
    isBulletList: boolean;
    isOrderedList: boolean;
    isTaskList: boolean;
    textColor: string | null;
    highlightColor: string | null;
};

const DEFAULT_STATE: ToolbarState = {
    canUndo: false,
    canRedo: false,
    activeStyle: "paragraph",
    isBold: false,
    isItalic: false,
    isUnderline: false,
    isLink: false,
    isBulletList: false,
    isOrderedList: false,
    isTaskList: false,
    textColor: null,
    highlightColor: null,
};

function getActiveTextStyle(editor: Editor): ActiveTextStyle {
    if (editor.isActive("heading", { level: 1 })) return "h1";
    if (editor.isActive("heading", { level: 2 })) return "h2";
    if (editor.isActive("heading", { level: 3 })) return "h3";
    if (editor.isActive("blockquote")) return "blockquote";
    if (editor.isActive("codeBlock")) return "codeBlock";
    return "paragraph";
}

export function EditorToolbar({ editor }: EditorToolbarProps) {
    const state =
        useEditorState({
            editor,
            selector: (ctx): ToolbarState => {
                if (!ctx.editor) {
                    return DEFAULT_STATE;
                }

                const current = ctx.editor;
                const textStyle = current.getAttributes("textStyle");
                const highlight = current.getAttributes("highlight");

                return {
                    canUndo: current.can().undo(),
                    canRedo: current.can().redo(),
                    activeStyle: getActiveTextStyle(current),
                    isBold: current.isActive("bold"),
                    isItalic: current.isActive("italic"),
                    isUnderline: current.isActive("underline"),
                    isLink: current.isActive("link"),
                    isBulletList: current.isActive("bulletList"),
                    isOrderedList: current.isActive("orderedList"),
                    isTaskList: current.isActive("taskList"),
                    textColor: (textStyle.color as string | undefined) ?? null,
                    highlightColor:
                        (highlight.color as string | undefined) ?? null,
                };
            },
        }) ?? DEFAULT_STATE;

    if (!editor) {
        return (
            <div
                className="h-11 w-full rounded-xl border border-border bg-surface"
                aria-hidden="true"
            />
        );
    }

    return (
        <div
            role="toolbar"
            aria-label="Editor formatting tools"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-surface px-2 py-1.5 shadow-xs"
        >
            <div className="flex items-center gap-0.5">
                <ToolbarButton
                    aria-label="Undo"
                    title="Undo (Ctrl/Cmd+Z)"
                    disabled={!state.canUndo}
                    onClick={() => editor.chain().focus().undo().run()}
                >
                    <Undo2 className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    aria-label="Redo"
                    title="Redo (Ctrl/Cmd+Shift+Z)"
                    disabled={!state.canRedo}
                    onClick={() => editor.chain().focus().redo().run()}
                >
                    <Redo2 className="h-4 w-4" />
                </ToolbarButton>
            </div>

            <Separator orientation="vertical" className="mx-1 h-5" />

            <TextStyleMenu editor={editor} activeStyle={state.activeStyle} />

            <Separator orientation="vertical" className="mx-1 h-5" />

            <div className="flex items-center gap-0.5">
                <ToolbarButton
                    active={state.isBold}
                    aria-label="Bold"
                    title="Bold (Ctrl/Cmd+B)"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    <Bold className="h-4 w-4" strokeWidth={2.5} />
                </ToolbarButton>
                <ToolbarButton
                    active={state.isItalic}
                    aria-label="Italic"
                    title="Italic (Ctrl/Cmd+I)"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    <Italic className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    active={state.isUnderline}
                    aria-label="Underline"
                    title="Underline (Ctrl/Cmd+U)"
                    onClick={() =>
                        editor.chain().focus().toggleUnderline().run()
                    }
                >
                    <Underline className="h-4 w-4" />
                </ToolbarButton>
                <ColorHighlightMenu
                    editor={editor}
                    textColor={state.textColor}
                    highlightColor={state.highlightColor}
                />
                <LinkMenu editor={editor} isLink={state.isLink} />
            </div>

            <Separator orientation="vertical" className="mx-1 h-5" />

            <div className="flex items-center gap-0.5">
                <ToolbarButton
                    active={state.isBulletList}
                    aria-label="Bullet list"
                    title="Bullet list"
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                >
                    <List className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    active={state.isOrderedList}
                    aria-label="Numbered list"
                    title="Numbered list"
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                >
                    <ListOrdered className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    active={state.isTaskList}
                    aria-label="Checklist"
                    title="Checklist"
                    onClick={() =>
                        editor.chain().focus().toggleTaskList().run()
                    }
                >
                    <ListTodo className="h-4 w-4" />
                </ToolbarButton>
                <InsertMenu editor={editor} />
            </div>

            <div className="ml-auto flex items-center gap-1.5 pl-1">
                <ToolbarButton aria-label="Add comment" title="Add comment">
                    <MessageSquarePlus className="h-4 w-4" />
                </ToolbarButton>

                <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-warning/40 bg-warning-subtle px-2.5 text-xs font-semibold text-rust transition-colors hover:bg-highlight-quote focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Ask AI</span>
                </button>
            </div>
        </div>
    );
}
