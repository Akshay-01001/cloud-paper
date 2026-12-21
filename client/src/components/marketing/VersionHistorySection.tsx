import { cn } from "@/lib/utils";

const STEPS = [
    {
        number: "1",
        badgeClass: "bg-primary text-on-primary",
        title: "Save a version",
        description:
            "Write a short message, like a commit. It records who saved it and when.",
        commit: "● e41b9c2 Added timeline section",
    },
    {
        number: "2",
        badgeClass: "bg-primary text-on-primary",
        title: "View any version",
        description:
            "Open an older version to read it. It opens read-only, so nothing changes by accident.",
        commit: "◎ 9a07d3f Tightened launch timeline",
    },
    {
        number: "3",
        badgeClass: "bg-warning text-on-primary",
        title: "Restore safely",
        description:
            "Bring an old version back. It's added as a new version, and nothing newer is deleted.",
        commit: '● 3d1f0aa Restored "Tightened…"',
    },
] as const;

export function VersionHistorySection() {
    return (
        <section
            id="version-history"
            className="scroll-mt-20 px-6 py-12 sm:py-16"
        >
            <div className="mx-auto max-w-6xl rounded-3xl bg-inverse p-8 text-on-primary sm:p-12 lg:p-14">
                <p className="text-xs font-semibold tracking-[0.12em] text-warning uppercase">
                    Version history
                </p>
                <h2 className="mt-3 max-w-2xl text-3xl leading-[1.12] font-bold tracking-tight text-on-primary sm:text-4xl">
                    Go back in time without losing today&apos;s work.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-primary/70 sm:text-base">
                    Restoring an old version never deletes anything. It adds a
                    new version on top, so the newer work is still in the
                    history if you need it.
                </p>

                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {STEPS.map((step) => (
                        <div
                            key={step.number}
                            className="flex flex-col rounded-2xl border border-on-primary/10 bg-inverse-card p-5"
                        >
                            <span
                                className={cn(
                                    "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold",
                                    step.badgeClass,
                                )}
                            >
                                {step.number}
                            </span>

                            <h3 className="mt-4 text-base font-bold text-on-primary">
                                {step.title}
                            </h3>
                            <p className="mt-2 flex-1 text-xs leading-relaxed text-on-primary/70">
                                {step.description}
                            </p>

                            <div className="mt-5 truncate rounded-lg bg-inverse px-3 py-2 font-mono text-[11px] text-on-primary/85">
                                {step.commit}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
