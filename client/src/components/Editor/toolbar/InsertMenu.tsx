import { useState, type FormEvent } from "react";
import type { Editor } from "@tiptap/core";
import {
    ChevronDown,
    Code2,
    ImageIcon,
    ListTodo,
    Minus,
    Plus,
    Quote,
    Table,
} from "lucide-react";
import { ToolbarButton } from "@/components/Editor/toolbar/ToolbarButton";
import { ToolbarDropdown } from "@/components/Editor/toolbar/ToolbarDropdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type InsertMenuProps = {
    editor: Editor;
};

export function InsertMenu({ editor }: InsertMenuProps) {
    const [open, setOpen] = useState(false);
    const [showImageForm, setShowImageForm] = useState(false);
    const [imageUrl, setImageUrl] = useState("");

    const closeAll = () => {
        setOpen(false);
        setShowImageForm(false);
        setImageUrl("");
    };

    const handleInsertImage = (event: FormEvent) => {
        event.preventDefault();
        const trimmed = imageUrl.trim();
        if (!trimmed) {
            return;
        }
        editor.chain().focus().setImage({ src: trimmed }).run();
        closeAll();
    };

    const items = [
        {
            id: "image",
            label: "Image",
            description: "Embed from an image link",
            icon: ImageIcon,
            onSelect: () => setShowImageForm(true),
        },
        {
            id: "table",
            label: "Table",
            description: "Rows and columns",
            icon: Table,
            onSelect: () => {
                editor
                    .chain()
                    .focus()
                    .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                    .run();
                closeAll();
            },
        },
        {
            id: "checklist",
            label: "Checklist",
            description: "Track small tasks",
            icon: ListTodo,
            onSelect: () => {
                editor.chain().focus().toggleTaskList().run();
                closeAll();
            },
        },
        {
            id: "divider",
            label: "Divider",
            description: "Split sections",
            icon: Minus,
            onSelect: () => {
                editor.chain().focus().setHorizontalRule().run();
                closeAll();
            },
        },
        {
            id: "quote",
            label: "Quote",
            description: "Call out a passage",
            icon: Quote,
            onSelect: () => {
                editor.chain().focus().toggleBlockquote().run();
                closeAll();
            },
        },
        {
            id: "codeBlock",
            label: "Code block",
            description: "Monospace code snippet",
            icon: Code2,
            onSelect: () => {
                editor.chain().focus().toggleCodeBlock().run();
                closeAll();
            },
        },
    ] as const;

    return (
        <ToolbarDropdown
            open={open}
            onOpenChange={(next) => {
                setOpen(next);
                if (!next) {
                    setShowImageForm(false);
                    setImageUrl("");
                }
            }}
            panelClassName="w-64 p-1.5"
            trigger={
                <ToolbarButton
                    active={open}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-label="Insert block"
                    title="Insert"
                    onClick={() => setOpen((prev) => !prev)}
                    className="gap-0.5 px-2"
                >
                    <Plus className="h-4 w-4" />
                    <ChevronDown className="h-3 w-3 text-ink-muted" />
                </ToolbarButton>
            }
        >
            {showImageForm ? (
                <form onSubmit={handleInsertImage} className="space-y-2.5 p-2">
                    <div className="space-y-1.5">
                        <Label htmlFor="editor-image-url" className="text-xs">
                            Image URL
                        </Label>
                        <Input
                            id="editor-image-url"
                            type="url"
                            value={imageUrl}
                            onChange={(event) =>
                                setImageUrl(event.target.value)
                            }
                            placeholder="https://example.com/image.png"
                            className="h-9 rounded-lg bg-input px-3 text-xs"
                            autoFocus
                        />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-lg"
                            onClick={() => setShowImageForm(false)}
                        >
                            Back
                        </Button>
                        <Button type="submit" size="sm" className="rounded-lg">
                            Insert
                        </Button>
                    </div>
                </form>
            ) : (
                <div className="space-y-0.5">
                    {items.map((item) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="menuitem"
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={item.onSelect}
                                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-surface-muted"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                                    <Icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-xs font-semibold text-ink">
                                        {item.label}
                                    </span>
                                    <span className="block truncate text-[11px] text-ink-faint">
                                        {item.description}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </ToolbarDropdown>
    );
}
