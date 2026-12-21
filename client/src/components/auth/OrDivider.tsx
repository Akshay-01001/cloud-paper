import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type OrDividerProps = {
    text?: string;
    className?: string;
};

export function OrDivider({
    text = "or log in with email",
    className,
}: OrDividerProps) {
    return (
        <div
            className={cn("flex items-center gap-3", className)}
            role="separator"
            aria-label={text}
        >
            <Separator className="flex-1" />
            <span className="text-xs whitespace-nowrap text-ink-faint">
                {text}
            </span>
            <Separator className="flex-1" />
        </div>
    );
}
