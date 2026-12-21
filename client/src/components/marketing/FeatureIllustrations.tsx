import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function LiveCursorsIllustration() {
    return (
        <div className="relative h-40 overflow-hidden rounded-xl bg-primary-subtle p-5">
            <div className="space-y-3 pt-2">
                <div className="h-2.5 w-3/4 rounded-full bg-surface/80" />
                <div className="h-2.5 w-full rounded-full bg-surface/80" />
                <div className="h-2.5 w-5/6 rounded-full bg-surface/80" />
                <div className="h-2.5 w-2/3 rounded-full bg-surface/80" />
            </div>

            <div className="absolute top-6 right-12 flex flex-col items-start">
                <span className="rounded-sm bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-on-primary shadow-sm">
                    Priya
                </span>
                <span className="h-8 w-0.5 bg-accent" aria-hidden="true" />
            </div>

            <div className="absolute bottom-5 left-24 flex flex-col items-start">
                <span className="rounded-sm bg-teal px-1.5 py-0.5 text-[10px] font-semibold text-on-primary shadow-sm">
                    Arjun
                </span>
                <span className="h-7 w-0.5 bg-teal" aria-hidden="true" />
            </div>
        </div>
    );
}

export function CommentsIllustration() {
    return (
        <div className="flex h-40 items-center justify-center rounded-xl bg-warning-subtle/70 p-4">
            <div className="w-full rounded-xl border border-border-subtle bg-surface p-3.5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-avatar-arjun text-[10px] font-semibold text-on-primary">
                            AM
                        </span>
                        <span className="text-xs font-semibold text-ink">
                            Arjun Mehta
                        </span>
                    </div>
                    <Badge variant="success" className="gap-1 px-2 py-0.5">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                        Resolved
                    </Badge>
                </div>
                <p className="mt-2.5 text-xs text-ink-muted">
                    Should Team include SSO?
                </p>
            </div>
        </div>
    );
}

const AI_ACTIONS = [
    { label: "Improve writing", active: true },
    { label: "Summarize", active: false },
    { label: "Translate", active: false },
    { label: "Fix grammar", active: false },
] as const;

export function AiSuggestionIllustration() {
    return (
        <div className="flex h-40 flex-col justify-between rounded-xl bg-warning-subtle/50 p-4">
            <div className="flex flex-wrap gap-1.5">
                {AI_ACTIONS.map((action) => (
                    <span
                        key={action.label}
                        className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-medium",
                            action.active
                                ? "bg-warning-subtle text-rust ring-1 ring-warning/30"
                                : "bg-surface text-ink-muted",
                        )}
                    >
                        {action.label}
                    </span>
                ))}
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface p-3 text-xs leading-relaxed text-ink shadow-sm">
                General availability follows two weeks after the beta.
            </div>
        </div>
    );
}

const COMMITS = [
    {
        label: "Added timeline section",
        hash: "e41b9c2",
        dot: "bg-success",
    },
    {
        label: "AI: Improve writing",
        hash: "5c2e8a1",
        dot: "border-2 border-warning bg-transparent",
    },
    {
        label: "First full draft",
        hash: "1f9b4e0",
        dot: "border-2 border-primary bg-transparent",
    },
] as const;

export function VersionCommitsIllustration() {
    return (
        <div className="flex h-40 items-center justify-center rounded-xl bg-primary-subtle/70 p-4">
            <ul className="w-full space-y-2 rounded-xl border border-border-subtle bg-surface p-3.5 shadow-sm">
                {COMMITS.map((commit) => (
                    <li
                        key={commit.hash}
                        className="flex items-center justify-between gap-2 text-xs"
                    >
                        <span className="flex items-center gap-2 text-ink">
                            <span
                                className={cn(
                                    "h-2.5 w-2.5 shrink-0 rounded-full",
                                    commit.dot,
                                )}
                                aria-hidden="true"
                            />
                            <span className="truncate">{commit.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-primary">
                            {commit.hash}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
