import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const AVATARS = [
    { initials: "PS", bg: "bg-avatar-priya" },
    { initials: "AM", bg: "bg-avatar-arjun" },
    { initials: "YO", bg: "bg-avatar-you" },
] as const;

const HISTORY_ITEMS = [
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

const TOOLBAR_ITEMS = ["B", "I", "U", "A"] as const;

export function HeroEditorPreview() {
    return (
        <div className="relative mx-auto mt-14 max-w-5xl pb-8 sm:pb-12">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-3">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-ink">
                            Q1 product launch plan
                        </span>
                        <span className="hidden items-center gap-1.5 text-xs text-ink-faint sm:inline-flex">
                            <span
                                className="h-1.5 w-1.5 rounded-full bg-success"
                                aria-hidden="true"
                            />
                            All changes saved
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-1.5" aria-hidden="true">
                            {AVATARS.map((avatar) => (
                                <span
                                    key={avatar.initials}
                                    className={cn(
                                        "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-on-primary ring-2 ring-surface",
                                        avatar.bg,
                                    )}
                                >
                                    {avatar.initials}
                                </span>
                            ))}
                        </div>
                        <span className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-on-primary">
                            Save version
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px]">
                    <div className="p-6 text-left sm:p-8">
                        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border-subtle bg-bg/70 px-2 py-1.5 text-xs">
                            <span className="px-2 font-medium text-ink-muted">
                                Normal text
                            </span>
                            <span className="mx-1 h-4 w-px bg-border" />
                            {TOOLBAR_ITEMS.map((item) => (
                                <span
                                    key={item}
                                    className={cn(
                                        "flex h-6 w-6 items-center justify-center rounded-md font-semibold text-ink-muted",
                                        item === "B" &&
                                            "bg-primary-subtle text-primary",
                                        item === "I" && "italic",
                                        item === "U" && "underline",
                                        item === "A" &&
                                            "underline decoration-warning decoration-2 underline-offset-2",
                                    )}
                                >
                                    {item}
                                </span>
                            ))}
                            <span className="ml-1 rounded-md bg-warning-subtle px-2 py-1 font-semibold text-rust">
                                Ask AI
                            </span>
                        </div>

                        <h3 className="mt-7 text-2xl font-bold tracking-tight text-ink">
                            Q1 product launch plan
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-ink-muted">
                            We plan to{" "}
                            <span className="rounded-xs border-b-2 border-warning bg-highlight-quote px-0.5 text-ink">
                                launch on March 18
                            </span>
                            <span
                                className="relative mx-px inline-block w-0 align-baseline"
                                aria-hidden="true"
                            >
                                <span className="inline-block h-[1.15em] w-[2px] translate-y-[2px] bg-accent" />
                                <span className="absolute -top-5 left-0 rounded-sm bg-accent px-1.5 py-0.5 text-[10px] leading-none font-semibold whitespace-nowrap text-on-primary shadow-sm">
                                    Priya Sharma
                                </span>
                            </span>{" "}
                            with a public beta for existing customers, followed
                            by general availability two weeks later.
                        </p>

                        <h4 className="mt-6 text-base font-bold text-ink">
                            Timeline
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-ink-muted">
                            Beta opens on Feb 10, followed by feedback review on
                            Mar 4 and public launch on Mar 18
                            <span
                                className="relative mx-px inline-block w-0 align-baseline"
                                aria-hidden="true"
                            >
                                <span className="inline-block h-[1.15em] w-[2px] translate-y-[2px] bg-teal" />
                                <span className="absolute -top-5 left-0 rounded-sm bg-teal px-1.5 py-0.5 text-[10px] leading-none font-semibold whitespace-nowrap text-on-primary shadow-sm">
                                    Arjun Mehta
                                </span>
                            </span>
                            .
                        </p>
                    </div>

                    <aside className="space-y-4 border-t border-border-subtle bg-surface-raised/40 p-5 text-left lg:border-t-0 lg:border-l">
                        <div className="rounded-xl border border-border-subtle bg-surface p-3.5 shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-avatar-priya text-[10px] font-semibold text-on-primary">
                                        PS
                                    </span>
                                    <span className="text-xs font-semibold text-ink">
                                        Priya Sharma
                                    </span>
                                </div>
                                <span className="rounded-md border border-border px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                                    Resolve
                                </span>
                            </div>
                            <p className="mt-2.5 rounded-md bg-highlight-quote/70 px-2.5 py-1.5 text-xs text-ink">
                                &ldquo;launch on March 18&rdquo;
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                                Can we confirm this date with the infra team
                                first?
                            </p>
                        </div>

                        <div className="space-y-2.5 px-1">
                            <p className="text-[11px] font-semibold tracking-wide text-ink-faint uppercase">
                                History
                            </p>
                            <ul className="space-y-2.5">
                                {HISTORY_ITEMS.map((item) => (
                                    <li
                                        key={item.hash}
                                        className="flex items-center justify-between gap-2 text-xs"
                                    >
                                        <span className="flex items-center gap-2 text-ink">
                                            <span
                                                className={cn(
                                                    "h-2.5 w-2.5 shrink-0 rounded-full",
                                                    item.dot,
                                                )}
                                                aria-hidden="true"
                                            />
                                            <span className="truncate">
                                                {item.label}
                                            </span>
                                        </span>
                                        <span className="font-mono text-[11px] text-primary">
                                            {item.hash}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>

            <div className="mt-4 rounded-xl border border-warning/40 bg-warning-subtle p-4 text-left shadow-lg shadow-warning/10 sm:absolute sm:-bottom-1 sm:left-4 sm:mt-0 sm:w-80">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rust">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>AI · Make shorter</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink">
                    Beta Feb 10, feedback Mar 4, launch Mar 18.
                </p>
                <div className="mt-3 flex items-center gap-2">
                    <Button size="sm" type="button">
                        Replace
                    </Button>
                    <Button variant="outline" size="sm" type="button">
                        Discard
                    </Button>
                    <Badge variant="default" className="ml-auto text-[10px]">
                        Preview
                    </Badge>
                </div>
            </div>
        </div>
    );
}
