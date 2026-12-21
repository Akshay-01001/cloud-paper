import { ArrowRight } from "lucide-react";
import { HeroEditorPreview } from "@/components/marketing/HeroEditorPreview";
import { Button } from "@/components/ui/button";

export function HeroSection() {
    return (
        <section className="px-6 pt-16 pb-20 text-center sm:pt-24 sm:pb-24">
            <div className="mx-auto max-w-5xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-ink-muted shadow-xs">
                    <span
                        className="h-1.5 w-1.5 rounded-full bg-warning"
                        aria-hidden="true"
                    />
                    <span>
                        Live collaboration · AI built in · Version history
                    </span>
                </div>

                <h1 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.06] font-bold tracking-tight text-ink sm:text-6xl">
                    Write{" "}
                    <span className="border-b-[5px] border-warning pb-0.5">
                        together
                    </span>
                    . Keep every version.
                </h1>

                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                    A shared editor for teams. Type at the same time, discuss in
                    comments, ask AI to rewrite, and go back to any saved
                    version, like commits for your documents.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Button size="lg" asChild>
                        <a href="/sign-up">
                            <span>Start writing</span>
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                        <a href="/editor">Open the live demo</a>
                    </Button>
                </div>

                <p className="mt-4 text-xs text-ink-faint">
                    Works in your browser. Keeps working offline.
                </p>

                <HeroEditorPreview />
            </div>
        </section>
    );
}
