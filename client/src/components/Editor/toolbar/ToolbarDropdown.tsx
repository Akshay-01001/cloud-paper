import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ToolbarDropdownProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    trigger: ReactNode;
    children: ReactNode;
    align?: "start" | "end";
    panelClassName?: string;
    className?: string;
};

export function ToolbarDropdown({
    open,
    onOpenChange,
    trigger,
    children,
    align = "start",
    panelClassName,
    className,
}: ToolbarDropdownProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                onOpenChange(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onOpenChange(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, onOpenChange]);

    return (
        <div ref={containerRef} className={cn("relative shrink-0", className)}>
            {trigger}
            {open && (
                <div
                    role="menu"
                    className={cn(
                        "absolute top-full z-50 mt-2 rounded-2xl border border-border bg-surface p-2 text-ink shadow-xl shadow-black/10",
                        align === "end" ? "right-0" : "left-0",
                        panelClassName,
                    )}
                >
                    {children}
                </div>
            )}
        </div>
    );
}
