import { useState } from "react";
import type { Editor } from "@tiptap/core";
import { Check, ChevronDown } from "lucide-react";
import { ToolbarButton } from "@/components/Editor/toolbar/ToolbarButton";
import { ToolbarDropdown } from "@/components/Editor/toolbar/ToolbarDropdown";
import { cn } from "@/lib/utils";

export type ActiveTextStyle =
    "paragraph" | "h1" | "h2" | "h3" | "blockquote" | "codeBlock";

type StyleOption = {
    id: ActiveTextStyle;
    label: string;
    shortcut: string;
    previewClassName: string;
    apply: (editor: Editor) => void;
};

const STYLE_OPTIONS: readonly StyleOption[] = [
    {
        id: "paragraph",
        label: "Normal text",
        shortcut: "⌘⌥0",
        previewClassName: "text-sm font-normal text-ink",
        apply: (editor) => editor.chain().focus().setParagraph().run(),
    },
    {
        id: "h1",
        label: "Heading 1",
        shortcut: "⌘⌥1",
        previewClassName: "text-lg font-bold tracking-tight text-ink",
        apply: (editor) =>
            editor.chain().focus().toggleHeading({ level: 1 }).run(),
    },
    {
        id: "h2",
        label: "Heading 2",
        shortcut: "⌘⌥2",
        previewClassName: "text-base font-bold tracking-tight text-ink",
        apply: (editor) =>
            editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
        id: "h3",
        label: "Heading 3",
        shortcut: "⌘⌥3",
        previewClassName: "text-sm font-semibold text-ink",
        apply: (editor) =>
            editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
        id: "blockquote",
        label: "“ Quote",
        shortcut: "⌘⇧9",
        previewClassName: "text-sm font-normal text-ink-muted",
        apply: (editor) => editor.chain().focus().toggleBlockquote().run(),
    },
    {
        id: "codeBlock",
        label: "Code block",
        shortcut: "⌘⌥C",
        previewClassName: "font-mono text-xs font-medium text-rust",
        apply: (editor) => editor.chain().focus().toggleCodeBlock().run(),
    },
];

const ACTIVE_LABELS: Record<ActiveTextStyle, string> = {
    paragraph: "Normal text",
    h1: "Heading 1",
    h2: "Heading 2",
    h3: "Heading 3",
    blockquote: "Quote",
    codeBlock: "Code block",
};

type TextStyleMenuProps = {
    editor: Editor;
    activeStyle: ActiveTextStyle;
};

export function TextStyleMenu({ editor, activeStyle }: TextStyleMenuProps) {
    const [open, setOpen] = useState(false);

    return (
        <ToolbarDropdown
            open={open}
            onOpenChange={setOpen}
            panelClassName="w-60 p-1.5"
            trigger={
                <ToolbarButton
                    active={open || activeStyle !== "paragraph"}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-label="Text style"
                    onClick={() => setOpen((prev) => !prev)}
                    className="h-8 min-w-[116px] justify-between px-2.5 text-ink"
                >
                    <span className="truncate">
                        {ACTIVE_LABELS[activeStyle]}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                </ToolbarButton>
            }
        >
            <div className="space-y-0.5">
                {STYLE_OPTIONS.map((option) => {
                    const isSelected = activeStyle === option.id;

                    return (
                        <button
                            key={option.id}
                            type="button"
                            role="menuitem"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                                option.apply(editor);
                                setOpen(false);
                            }}
                            className={cn(
                                "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors",
                                isSelected
                                    ? "bg-primary-subtle"
                                    : "hover:bg-surface-muted",
                            )}
                        >
                            <span className={option.previewClassName}>
                                {option.label}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="text-[11px] text-ink-faint">
                                    {option.shortcut}
                                </span>
                                {isSelected && (
                                    <Check
                                        className="h-3.5 w-3.5 text-primary"
                                        strokeWidth={2.5}
                                    />
                                )}
                            </span>
                        </button>
                    );
                })}
            </div>
        </ToolbarDropdown>
    );
}
