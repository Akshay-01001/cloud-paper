import * as React from "react";
import { cn } from "@/lib/utils";

type ToolbarButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
};

export const ToolbarButton = React.forwardRef<
    HTMLButtonElement,
    ToolbarButtonProps
>(
    (
        { className, active = false, type = "button", onMouseDown, ...props },
        ref,
    ) => (
        <button
            ref={ref}
            type={type}
            aria-pressed={active}
            onMouseDown={(event) => {
                event.preventDefault();
                onMouseDown?.(event);
            }}
            className={cn(
                "inline-flex h-8 min-w-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40",
                active
                    ? "bg-primary-subtle text-primary"
                    : "text-ink-muted hover:bg-surface-muted hover:text-ink",
                className,
            )}
            {...props}
        />
    ),
);
ToolbarButton.displayName = "ToolbarButton";
