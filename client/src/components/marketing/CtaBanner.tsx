import { Button } from "@/components/ui/button";

export function CtaBanner() {
    return (
        <section className="px-6 pt-8 pb-20 sm:pb-24">
            <div className="mx-auto max-w-6xl rounded-3xl bg-brand-panel px-8 py-14 text-center text-on-primary sm:px-12 sm:py-16">
                <h2 className="mx-auto max-w-xl text-3xl leading-[1.12] font-bold tracking-tight text-on-primary sm:text-4xl">
                    Your next document starts here.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-on-primary/80 sm:text-base">
                    Invite your team, write together, and never worry about
                    losing a good draft again.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Button
                        size="lg"
                        className="bg-surface text-ink hover:bg-surface-muted"
                        asChild
                    >
                        <a href="/sign-up">Start writing</a>
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="border-on-primary/35 bg-transparent text-on-primary hover:bg-on-primary/10"
                        asChild
                    >
                        <a href="/editor">Open the live demo</a>
                    </Button>
                </div>
            </div>
        </section>
    );
}
