import { Check } from "lucide-react";
import { DocumentPreviewCard } from "@/components/auth/DocumentPreviewCard";
import { cn } from "@/lib/utils";

const HIGHLIGHTS = [
    "Edit together with live cursors",
    "Comments that stay attached to their text",
    "Restore any saved version, safely",
] as const;

type AuthBrandPanelProps = {
    className?: string;
};

export function AuthBrandPanel({ className }: AuthBrandPanelProps) {
    return (
        <div
            className={cn(
                "flex h-full w-full flex-col justify-center rounded-3xl bg-brand-panel px-10 py-12 text-on-primary xl:px-14",
                className,
            )}
        >
            <div className="mx-auto w-full max-w-lg">
                <p className="text-xs font-semibold tracking-[0.12em] text-on-primary/70 uppercase">
                    Your team is already writing
                </p>
                <h2 className="mt-3.5 text-3xl leading-[1.12] font-bold tracking-tight text-on-primary xl:text-[2.6rem]">
                    Pick up right where everyone left off.
                </h2>

                <DocumentPreviewCard className="mt-8" />

                <ul className="mt-8 space-y-3">
                    {HIGHLIGHTS.map((item) => (
                        <li
                            key={item}
                            className="flex items-center gap-3 text-sm text-on-primary/90"
                        >
                            <Check
                                className="h-4 w-4 shrink-0 text-on-primary"
                                strokeWidth={2.5}
                            />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
