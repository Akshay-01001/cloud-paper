import { useState } from "react";
import type { Editor } from "@tiptap/core";
import { Baseline } from "lucide-react";
import { ToolbarButton } from "@/components/Editor/toolbar/ToolbarButton";
import { ToolbarDropdown } from "@/components/Editor/toolbar/ToolbarDropdown";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { theme } from "@/theme";

const TEXT_COLORS = [
    {
        key: "default",
        label: "Default",
        value: null,
        swatch: theme.palette.text.default,
    },
    {
        key: "gray",
        label: "Gray",
        value: theme.palette.text.gray,
        swatch: theme.palette.text.gray,
    },
    {
        key: "purple",
        label: "Purple",
        value: theme.palette.text.purple,
        swatch: theme.palette.text.purple,
    },
    {
        key: "rust",
        label: "Rust",
        value: theme.palette.text.rust,
        swatch: theme.palette.text.rust,
    },
    {
        key: "teal",
        label: "Teal",
        value: theme.palette.text.teal,
        swatch: theme.palette.text.teal,
    },
    {
        key: "pink",
        label: "Pink",
        value: theme.palette.text.pink,
        swatch: theme.palette.text.pink,
    },
] as const;

const HIGHLIGHT_COLORS = [
    {
        key: "none",
        label: "None",
        value: null,
        swatch: theme.palette.highlight.none,
    },
    {
        key: "peach",
        label: "Peach",
        value: theme.palette.highlight.peach,
        swatch: theme.palette.highlight.peach,
    },
    {
        key: "purple",
        label: "Purple",
        value: theme.palette.highlight.purple,
        swatch: theme.palette.highlight.purple,
    },
    {
        key: "green",
        label: "Green",
        value: theme.palette.highlight.green,
        swatch: theme.palette.highlight.green,
    },
    {
        key: "yellow",
        label: "Yellow",
        value: theme.palette.highlight.yellow,
        swatch: theme.palette.highlight.yellow,
    },
    {
        key: "blue",
        label: "Blue",
        value: theme.palette.highlight.blue,
        swatch: theme.palette.highlight.blue,
    },
] as const;

type ColorHighlightMenuProps = {
    editor: Editor;
    textColor: string | null;
    highlightColor: string | null;
};

export function ColorHighlightMenu({
    editor,
    textColor,
    highlightColor,
}: ColorHighlightMenuProps) {
    const [open, setOpen] = useState(false);

    return (
        <ToolbarDropdown
            open={open}
            onOpenChange={setOpen}
            panelClassName="w-64 p-3.5"
            trigger={
                <ToolbarButton
                    active={open || Boolean(textColor || highlightColor)}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-label="Text color and highlight"
                    title="Text color and highlight"
                    onClick={() => setOpen((prev) => !prev)}
                    className="relative"
                >
                    <Baseline className="h-4 w-4" />
                    <span
                        className="absolute right-2 bottom-1.5 left-2 h-0.5 rounded-full"
                        style={{
                            backgroundColor: textColor ?? theme.light.warning,
                        }}
                        aria-hidden="true"
                    />
                </ToolbarButton>
            }
        >
            <div className="space-y-3.5">
                <div>
                    <p className="mb-2 text-xs font-medium text-ink-muted">
                        Text color
                    </p>
                    <div className="grid grid-cols-6 gap-1.5">
                        {TEXT_COLORS.map((item) => {
                            const isSelected =
                                (item.value === null && !textColor) ||
                                (item.value !== null &&
                                    textColor?.toLowerCase() ===
                                        item.value.toLowerCase());

                            return (
                                <button
                                    key={item.key}
                                    type="button"
                                    title={item.label}
                                    aria-label={`Text color ${item.label}`}
                                    onMouseDown={(event) =>
                                        event.preventDefault()
                                    }
                                    onClick={() => {
                                        if (item.value === null) {
                                            editor
                                                .chain()
                                                .focus()
                                                .unsetColor()
                                                .run();
                                        } else {
                                            editor
                                                .chain()
                                                .focus()
                                                .setColor(item.value)
                                                .run();
                                        }
                                    }}
                                    className={cn(
                                        "flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border bg-surface text-xs font-bold transition-colors",
                                        isSelected
                                            ? "border-primary ring-2 ring-primary/20"
                                            : "border-border hover:bg-surface-muted",
                                    )}
                                    style={{ color: item.swatch }}
                                >
                                    A
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <p className="mb-2 text-xs font-medium text-ink-muted">
                        Highlight
                    </p>
                    <div className="grid grid-cols-6 gap-1.5">
                        {HIGHLIGHT_COLORS.map((item) => {
                            const isSelected =
                                (item.value === null && !highlightColor) ||
                                (item.value !== null &&
                                    highlightColor?.toLowerCase() ===
                                        item.value.toLowerCase());

                            return (
                                <button
                                    key={item.key}
                                    type="button"
                                    title={item.label}
                                    aria-label={`Highlight ${item.label}`}
                                    onMouseDown={(event) =>
                                        event.preventDefault()
                                    }
                                    onClick={() => {
                                        if (item.value === null) {
                                            editor
                                                .chain()
                                                .focus()
                                                .unsetHighlight()
                                                .run();
                                        } else {
                                            editor
                                                .chain()
                                                .focus()
                                                .setHighlight({
                                                    color: item.value,
                                                })
                                                .run();
                                        }
                                    }}
                                    className={cn(
                                        "h-8 w-8 cursor-pointer rounded-lg border transition-transform hover:scale-105",
                                        isSelected
                                            ? "border-primary ring-2 ring-primary/20"
                                            : "border-border",
                                    )}
                                    style={{ backgroundColor: item.swatch }}
                                />
                            );
                        })}
                    </div>
                </div>

                <div className="rounded-lg bg-surface-muted px-3 py-2 text-xs text-ink-muted">
                    Preview:{" "}
                    <span
                        className="rounded-xs px-1 py-0.5 font-semibold"
                        style={{
                            color: textColor ?? "inherit",
                            backgroundColor: highlightColor ?? "transparent",
                        }}
                    >
                        sample text
                    </span>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-full rounded-lg"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                        editor
                            .chain()
                            .focus()
                            .unsetColor()
                            .unsetHighlight()
                            .run();
                        setOpen(false);
                    }}
                >
                    Remove color
                </Button>
            </div>
        </ToolbarDropdown>
    );
}
