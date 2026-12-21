import { cn } from "@/lib/utils";

type PanelTab = {
    id: string;
    label: string;
    count?: number;
    active?: boolean;
};

const DEFAULT_TABS: readonly PanelTab[] = [
    { id: "comments", label: "Comments", count: 2, active: true },
    { id: "ai", label: "AI" },
    { id: "history", label: "History", count: 5 },
];

type RightPanelTabsProps = {
    tabs?: readonly PanelTab[];
    className?: string;
};

export function RightPanelTabs({
    tabs = DEFAULT_TABS,
    className,
}: RightPanelTabsProps) {
    return (
        <div
            role="tablist"
            aria-label="Document side panel"
            className={cn(
                "flex items-center gap-5 border-b border-border px-4",
                className,
            )}
        >
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={Boolean(tab.active)}
                    className={cn(
                        "relative inline-flex cursor-pointer items-center gap-1.5 py-3 text-xs font-semibold transition-colors",
                        tab.active
                            ? "text-ink"
                            : "text-ink-muted hover:text-ink",
                    )}
                >
                    <span>{tab.label}</span>
                    {typeof tab.count === "number" && (
                        <span
                            className={cn(
                                "inline-flex min-w-4.5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] leading-none font-semibold",
                                tab.active
                                    ? "bg-primary text-on-primary"
                                    : "bg-surface-muted text-ink-muted",
                            )}
                        >
                            {tab.count}
                        </span>
                    )}
                    {tab.active && (
                        <span
                            className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary"
                            aria-hidden="true"
                        />
                    )}
                </button>
            ))}
        </div>
    );
}
