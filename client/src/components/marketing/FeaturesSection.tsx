import { FeatureCard } from "@/components/marketing/FeatureCard";
import {
    AiSuggestionIllustration,
    CommentsIllustration,
    LiveCursorsIllustration,
    VersionCommitsIllustration,
} from "@/components/marketing/FeatureIllustrations";

const FEATURES = [
    {
        title: "Edit at the same time",
        description:
            "See everyone's cursor as they type. Changes merge on their own, with no locks and no \"someone else is editing\" messages. Lose your connection and keep writing: it syncs when you're back.",
        illustration: <LiveCursorsIllustration />,
    },
    {
        title: "Comments that stay put",
        description:
            "Highlight any words and start a thread. Comments stay attached to that text even as the document changes around it. Resolve a thread when it's done, and reopen it any time.",
        illustration: <CommentsIllustration />,
    },
    {
        title: "AI that asks before it changes",
        description:
            "Select text and ask AI to rewrite, shorten, summarize or translate it. You see the suggestion first and choose to replace, insert or discard. Every AI change is saved as its own version.",
        illustration: <AiSuggestionIllustration />,
    },
    {
        title: "Versions, like commits",
        description:
            "Save a version with a short message whenever you reach a good point. Every version has an author, a time and a short code, so you can always tell what changed and when.",
        illustration: <VersionCommitsIllustration />,
    },
] as const;

export function FeaturesSection() {
    return (
        <section id="features" className="scroll-mt-20 px-6 py-16 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <p className="text-xs font-semibold tracking-[0.12em] text-rust uppercase">
                    Features
                </p>
                <h2 className="mt-3 max-w-xl text-3xl leading-[1.12] font-bold tracking-tight text-ink sm:text-4xl">
                    Everything a team needs to write one document.
                </h2>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {FEATURES.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            illustration={feature.illustration}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
