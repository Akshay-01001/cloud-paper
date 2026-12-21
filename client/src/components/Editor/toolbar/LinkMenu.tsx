import { useState, type FormEvent } from "react";
import type { Editor } from "@tiptap/core";
import { Link2 } from "lucide-react";
import { ToolbarButton } from "@/components/Editor/toolbar/ToolbarButton";
import { ToolbarDropdown } from "@/components/Editor/toolbar/ToolbarDropdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LinkMenuProps = {
    editor: Editor;
    isLink: boolean;
};

export function LinkMenu({ editor, isLink }: LinkMenuProps) {
    const [open, setOpen] = useState(false);
    const [text, setText] = useState("");
    const [url, setUrl] = useState("");

    const handleToggle = () => {
        if (!open) {
            const { from, to } = editor.state.selection;
            const selectedText = editor.state.doc.textBetween(from, to, " ");
            const existingHref =
                (editor.getAttributes("link").href as string | undefined) ?? "";

            setText(selectedText);
            setUrl(existingHref);
        }
        setOpen((prev) => !prev);
    };

    const handleApply = (event: FormEvent) => {
        event.preventDefault();
        const trimmedUrl = url.trim();
        if (!trimmedUrl) {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            setOpen(false);
            return;
        }

        const href =
            trimmedUrl.startsWith("http://") ||
            trimmedUrl.startsWith("https://") ||
            trimmedUrl.startsWith("mailto:")
                ? trimmedUrl
                : `https://${trimmedUrl}`;

        const { from, to } = editor.state.selection;
        const selectedText = editor.state.doc.textBetween(from, to, " ");
        const trimmedText = text.trim();

        if (trimmedText && (from === to || trimmedText !== selectedText)) {
            editor
                .chain()
                .focus()
                .insertContent({
                    type: "text",
                    text: trimmedText,
                    marks: [{ type: "link", attrs: { href } }],
                })
                .run();
        } else {
            editor
                .chain()
                .focus()
                .extendMarkRange("link")
                .setLink({ href })
                .run();
        }

        setOpen(false);
    };

    const handleRemove = () => {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
        setText("");
        setUrl("");
        setOpen(false);
    };

    return (
        <ToolbarDropdown
            open={open}
            onOpenChange={setOpen}
            panelClassName="w-72 p-3.5"
            trigger={
                <ToolbarButton
                    active={open || isLink}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-label="Insert or edit link"
                    title="Insert or edit link"
                    onClick={handleToggle}
                >
                    <Link2 className="h-4 w-4" />
                </ToolbarButton>
            }
        >
            <form onSubmit={handleApply} className="space-y-3">
                <div className="space-y-1.5">
                    <Label htmlFor="editor-link-text" className="text-xs">
                        Text
                    </Label>
                    <Input
                        id="editor-link-text"
                        type="text"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        placeholder="Link text"
                        className="h-9 rounded-lg bg-input px-3 text-xs"
                    />
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="editor-link-url" className="text-xs">
                        Link address
                    </Label>
                    <Input
                        id="editor-link-url"
                        type="text"
                        value={url}
                        onChange={(event) => setUrl(event.target.value)}
                        placeholder="https://example.com"
                        className="h-9 rounded-lg bg-input px-3 text-xs"
                        autoFocus
                    />
                </div>

                <div className="flex items-center justify-end gap-2 pt-0.5">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-lg"
                        disabled={!isLink && !url}
                        onClick={handleRemove}
                    >
                        Remove link
                    </Button>
                    <Button type="submit" size="sm" className="rounded-lg">
                        Apply
                    </Button>
                </div>
            </form>
        </ToolbarDropdown>
    );
}
