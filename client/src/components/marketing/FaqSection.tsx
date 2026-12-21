import { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
    {
        question: "Can more than one person edit at the same time?",
        answer: "Yes. Everyone sees each other's cursors and changes as they type. Edits are merged on their own, so no one overwrites anyone else.",
    },
    {
        question: "What happens if I lose my internet connection?",
        answer: "Keep writing right in your browser. Changes are saved locally and automatically merged once you reconnect.",
    },
    {
        question: "If I restore an old version, do I lose newer work?",
        answer: "Never. Restoring adds the older snapshot as a new version on top of your history, so newer work is always preserved.",
    },
    {
        question: "Does AI change my document without asking?",
        answer: "No. AI always shows a preview suggestion first. You choose whether to replace, insert, or discard, and every AI change is saved as its own version.",
    },
    {
        question: "Who can see my documents?",
        answer: "Your documents are private by default. Only people you invite—as Viewers or Editors—can access them.",
    },
] as const;

export function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleItem = (index: number) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    return (
        <section id="faq" className="scroll-mt-20 px-6 py-16 sm:py-24">
            <div className="mx-auto max-w-3xl">
                <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Questions
                </h2>

                <div className="mt-10 divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border bg-surface">
                    {FAQ_ITEMS.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div key={item.question}>
                                <button
                                    type="button"
                                    onClick={() => toggleItem(index)}
                                    aria-expanded={isOpen}
                                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                                >
                                    <span className="text-sm font-semibold text-ink sm:text-base">
                                        {item.question}
                                    </span>
                                    <span
                                        className={cn(
                                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                                            isOpen
                                                ? "bg-primary text-on-primary"
                                                : "rounded-lg bg-surface-muted text-ink-muted",
                                        )}
                                        aria-hidden="true"
                                    >
                                        {isOpen ? (
                                            <X className="h-3.5 w-3.5" />
                                        ) : (
                                            <Plus className="h-3.5 w-3.5" />
                                        )}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="px-6 pb-5 text-sm leading-relaxed text-ink-muted">
                                        {item.answer}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
