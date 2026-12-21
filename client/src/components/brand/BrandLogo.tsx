import { cn } from "@/lib/utils";

type BrandLogoProps = {
    name?: string;
    inverted?: boolean;
    showWordmark?: boolean;
    size?: "sm" | "default";
    ringClassName?: string;
    className?: string;
};

export function BrandLogo({
    name = "Cloud-Paper",
    inverted = false,
    showWordmark = true,
    size = "default",
    ringClassName,
    className,
}: BrandLogoProps) {
    const isSmall = size === "sm";

    return (
        <div className={cn("inline-flex items-center gap-2.5", className)}>
            <span
                className={cn(
                    "relative flex shrink-0 items-center justify-center bg-primary shadow-sm",
                    isSmall ? "h-8 w-8 rounded-lg" : "h-9 w-9 rounded-xl",
                )}
                aria-hidden="true"
            >
                <span
                    className={cn(
                        "flex flex-col",
                        isSmall ? "w-3.5 gap-[3px]" : "w-4 gap-1",
                    )}
                >
                    <span className="h-0.5 w-full rounded-full bg-on-primary" />
                    <span className="h-0.5 w-full rounded-full bg-on-primary" />
                    <span
                        className={cn(
                            "h-0.5 rounded-full bg-on-primary",
                            isSmall ? "w-2" : "w-2.5",
                        )}
                    />
                </span>
                <span
                    className={cn(
                        "absolute -top-0.5 -right-0.5 rounded-full bg-warning ring-2",
                        isSmall ? "h-2.5 w-2.5" : "h-3 w-3",
                        ringClassName ??
                            (inverted ? "ring-brand-panel" : "ring-bg"),
                    )}
                />
            </span>
            {showWordmark && (
                <span
                    className={cn(
                        "text-lg font-bold tracking-tight",
                        inverted ? "text-on-primary" : "text-ink",
                    )}
                >
                    {name}
                </span>
            )}
        </div>
    );
}
