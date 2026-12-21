import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors",
    {
        variants: {
            variant: {
                default: "bg-surface-muted text-ink-muted",
                primary: "bg-primary-subtle text-primary",
                warning: "bg-warning-subtle text-rust",
                success: "bg-success-chip text-success",
                accent: "bg-accent text-on-primary",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
    VariantProps<typeof badgeVariants>;

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <span
            className={cn(badgeVariants({ variant }), className)}
            {...props}
        />
    );
}

export { Badge, badgeVariants };
