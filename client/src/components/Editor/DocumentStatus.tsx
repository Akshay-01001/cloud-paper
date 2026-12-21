import { cn } from "@/lib/utils";

type DocumentStatusProps = {
    label?: string;
    className?: string;
};

export function DocumentStatus({
    label = "All changes saved",
    className,
}: DocumentStatusProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 text-xs text-ink-faint",
                className,
            )}
        >
            <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                aria-hidden="true"
            />
            <span className="truncate">{label}</span>
        </span>
    );
}
