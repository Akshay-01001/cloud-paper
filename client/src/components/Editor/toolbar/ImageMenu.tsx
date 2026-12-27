import { useState, type FormEvent } from "react";
import type { Editor } from "@tiptap/core";
import { ImageIcon } from "lucide-react";
import { ToolbarButton } from "@/components/Editor/toolbar/ToolbarButton";
import { ToolbarDropdown } from "@/components/Editor/toolbar/ToolbarDropdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ImageMenuProps = {
    editor: Editor;
};

/**
 * Toolbar button that inserts an image from a link.
 * @param props - The editor to insert into.
 * @returns The button and its form.
 */
export function ImageMenu({ editor }: ImageMenuProps) {
    const [open, setOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState("");

    /**
     * Inserts the image and closes the form.
     * @param event - Form submit event.
     * @returns Nothing.
     */
    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        const src = imageUrl.trim();
        if (!src) {
            return;
        }
        editor.chain().focus().setImage({ src }).run();
        setImageUrl("");
        setOpen(false);
    }

    return (
        <ToolbarDropdown
            open={open}
            onOpenChange={setOpen}
            panelClassName="w-64"
            trigger={
                <ToolbarButton
                    active={open}
                    aria-expanded={open}
                    aria-label="Image"
                    title="Image"
                    onClick={() => setOpen((prev) => !prev)}
                >
                    <ImageIcon className="h-4 w-4" />
                </ToolbarButton>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-2.5 p-2">
                <div className="space-y-1.5">
                    <Label htmlFor="editor-image-url" className="text-xs">
                        Image URL
                    </Label>
                    <Input
                        id="editor-image-url"
                        type="url"
                        value={imageUrl}
                        onChange={(event) => setImageUrl(event.target.value)}
                        placeholder="https://example.com/image.png"
                        className="h-9 rounded-lg bg-input px-3 text-xs"
                        autoFocus
                    />
                </div>
                <div className="flex justify-end">
                    <Button type="submit" size="sm" className="rounded-lg">
                        Insert
                    </Button>
                </div>
            </form>
        </ToolbarDropdown>
    );
}
