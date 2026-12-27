import { Eye, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";

type ModeToggleProps = {
    isEditing: boolean;
    canEdit: boolean;
    onChange: (isEditing: boolean) => void;
};

const MODES = [
    { label: "Edit", icon: Pencil, isEditing: true },
    { label: "Read only", icon: Eye, isEditing: false },
];

/**
 * Switches the document between editing and read only.
 * @param props - The current mode, whether editing is allowed, and the change handler.
 * @returns The two-button toggle.
 */
export function ModeToggle({ isEditing, canEdit, onChange }: ModeToggleProps) {
    return (
        <div
            role="group"
            aria-label="Document mode"
            className="flex shrink-0 gap-0.5 rounded-xl border border-border bg-input p-0.5"
        >
            {MODES.map((mode) => (
                <button
                    key={mode.label}
                    type="button"
                    aria-label={mode.label}
                    aria-pressed={mode.isEditing === isEditing}
                    title={mode.label}
                    disabled={mode.isEditing && !canEdit}
                    onClick={() => onChange(mode.isEditing)}
                    className={cn(
                        "flex h-7.5 cursor-pointer items-center gap-1.5 rounded-[10px] px-2 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 md:px-3",
                        mode.isEditing === isEditing
                            ? "bg-primary text-on-primary"
                            : "text-ink-muted hover:text-ink",
                    )}
                >
                    <mode.icon className="size-3.5" />
                    <span className="hidden md:inline">{mode.label}</span>
                </button>
            ))}
        </div>
    );
}
