import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Code,
    Code2,
    Italic,
    List,
    ListIndentDecrease,
    ListIndentIncrease,
    ListOrdered,
    ListTodo,
    MessageSquarePlus,
    Minus,
    Quote,
    Redo2,
    RemoveFormatting,
    Sparkles,
    Strikethrough,
    Table,
    Underline,
    Undo2,
} from "lucide-react";
import { ColorHighlightMenu } from "@/components/Editor/toolbar/ColorHighlightMenu";
import { ImageMenu } from "@/components/Editor/toolbar/ImageMenu";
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

const ALIGNMENTS = [
    { value: "left", label: "Align left", keys: "L", icon: AlignLeft },
    { value: "center", label: "Align center", keys: "E", icon: AlignCenter },
    { value: "right", label: "Align right", keys: "R", icon: AlignRight },
    { value: "justify", label: "Justify", keys: "J", icon: AlignJustify },
] as const;

type Alignment = (typeof ALIGNMENTS)[number]["value"];

type ToolbarState = {
    canUndo: boolean;
    canRedo: boolean;
    activeStyle: ActiveTextStyle;
    isBold: boolean;
    isItalic: boolean;
    isUnderline: boolean;
    isStrike: boolean;
    isCode: boolean;
    isLink: boolean;
    isBulletList: boolean;
    isOrderedList: boolean;
    isTaskList: boolean;
    isBlockquote: boolean;
    isCodeBlock: boolean;
    canIndent: boolean;
    canOutdent: boolean;
    alignment: Alignment;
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
    isStrike: false,
    isCode: false,
    isLink: false,
    isBulletList: false,
    isOrderedList: false,
    isTaskList: false,
    isBlockquote: false,
    isCodeBlock: false,
    canIndent: false,
    canOutdent: false,
    alignment: "left",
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

/**
 * Finds the alignment of the selected text.
 * @param editor - The editor to read.
 * @returns The alignment, or "left" when none is set.
 */
function getAlignment(editor: Editor): Alignment {
    const match = ALIGNMENTS.find(({ value }) =>
        editor.isActive({ textAlign: value }),
    );
    return match?.value ?? "left";
}

/**
 * Finds which kind of list item the cursor is in.
 * @param editor - The editor to read.
 * @returns The list item type.
 */
function getListItemType(editor: Editor) {
    return editor.isActive("taskItem") ? "taskItem" : "listItem";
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
                const listItemType = getListItemType(current);

                return {
                    canUndo: current.can().undo(),
                    canRedo: current.can().redo(),
                    activeStyle: getActiveTextStyle(current),
                    isBold: current.isActive("bold"),
                    isItalic: current.isActive("italic"),
                    isUnderline: current.isActive("underline"),
                    isStrike: current.isActive("strike"),
                    isCode: current.isActive("code"),
                    isLink: current.isActive("link"),
                    isBulletList: current.isActive("bulletList"),
                    isOrderedList: current.isActive("orderedList"),
                    isTaskList: current.isActive("taskList"),
                    isBlockquote: current.isActive("blockquote"),
                    isCodeBlock: current.isActive("codeBlock"),
                    canIndent: current.can().sinkListItem(listItemType),
                    canOutdent: current.can().liftListItem(listItemType),
                    alignment: getAlignment(current),
                    textColor: (textStyle.color as string | undefined) ?? null,
                    highlightColor:
                        (highlight.color as string | undefined) ?? null,
                };
            },
        }) ?? DEFAULT_STATE;

    if (!editor) {
        return (
            <div
                className="h-12 w-full shrink-0 border-b border-border bg-surface"
                aria-hidden="true"
            />
        );
    }

    return (
        <div
            role="toolbar"
            aria-label="Editor formatting tools"
            className="flex min-h-12 shrink-0 flex-wrap items-center gap-1 border-b border-border bg-surface px-3 py-1.5"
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
                <ToolbarButton
                    active={state.isStrike}
                    aria-label="Strikethrough"
                    title="Strikethrough (Ctrl/Cmd+Shift+S)"
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                    <Strikethrough className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    active={state.isCode}
                    aria-label="Inline code"
                    title="Inline code (Ctrl/Cmd+E)"
                    onClick={() => editor.chain().focus().toggleCode().run()}
                >
                    <Code className="h-4 w-4" />
                </ToolbarButton>
                <ColorHighlightMenu
                    editor={editor}
                    textColor={state.textColor}
                    highlightColor={state.highlightColor}
                />
                <LinkMenu editor={editor} isLink={state.isLink} />
                <ToolbarButton
                    aria-label="Clear formatting"
                    title="Clear formatting"
                    onClick={() => editor.chain().focus().unsetAllMarks().run()}
                >
                    <RemoveFormatting className="h-4 w-4" />
                </ToolbarButton>
            </div>

            <Separator orientation="vertical" className="mx-1 h-5" />

            <div className="flex items-center gap-0.5">
                {ALIGNMENTS.map(({ value, label, keys, icon: Icon }) => (
                    <ToolbarButton
                        key={value}
                        active={state.alignment === value}
                        aria-label={label}
                        title={`${label} (Ctrl/Cmd+Shift+${keys})`}
                        onClick={() =>
                            editor.chain().focus().setTextAlign(value).run()
                        }
                    >
                        <Icon className="h-4 w-4" />
                    </ToolbarButton>
                ))}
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
                <ToolbarButton
                    aria-label="Decrease indent"
                    title="Decrease list indent (Shift+Tab)"
                    disabled={!state.canOutdent}
                    onClick={() =>
                        editor
                            .chain()
                            .focus()
                            .liftListItem(getListItemType(editor))
                            .run()
                    }
                >
                    <ListIndentDecrease className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    aria-label="Increase indent"
                    title="Increase list indent (Tab)"
                    disabled={!state.canIndent}
                    onClick={() =>
                        editor
                            .chain()
                            .focus()
                            .sinkListItem(getListItemType(editor))
                            .run()
                    }
                >
                    <ListIndentIncrease className="h-4 w-4" />
                </ToolbarButton>
            </div>

            <Separator orientation="vertical" className="mx-1 h-5" />

            <div className="flex items-center gap-0.5">
                <ToolbarButton
                    active={state.isBlockquote}
                    aria-label="Quote"
                    title="Quote"
                    onClick={() =>
                        editor.chain().focus().toggleBlockquote().run()
                    }
                >
                    <Quote className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    active={state.isCodeBlock}
                    aria-label="Code block"
                    title="Code block"
                    onClick={() =>
                        editor.chain().focus().toggleCodeBlock().run()
                    }
                >
                    <Code2 className="h-4 w-4" />
                </ToolbarButton>
                <ToolbarButton
                    aria-label="Divider"
                    title="Divider"
                    onClick={() =>
                        editor.chain().focus().setHorizontalRule().run()
                    }
                >
                    <Minus className="h-4 w-4" />
                </ToolbarButton>
                <ImageMenu editor={editor} />
                <ToolbarButton
                    aria-label="Table"
                    title="Table"
                    onClick={() =>
                        editor
                            .chain()
                            .focus()
                            .insertTable({
                                rows: 3,
                                cols: 3,
                                withHeaderRow: true,
                            })
                            .run()
                    }
                >
                    <Table className="h-4 w-4" />
                </ToolbarButton>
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
