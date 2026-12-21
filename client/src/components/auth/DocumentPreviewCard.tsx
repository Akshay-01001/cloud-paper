import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type DocumentPreviewCardProps = {
    className?: string;
};

export function DocumentPreviewCard({ className }: DocumentPreviewCardProps) {
    return (
        <Card
            className={cn(
                "rounded-2xl border-0 bg-surface p-6 text-ink shadow-xl shadow-black/10",
                className,
            )}
        >
            <h3 className="text-base font-bold tracking-tight text-ink">
                Q1 product launch plan
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink">
                We plan to{" "}
                <span className="rounded-xs border-b-2 border-warning bg-highlight-quote px-0.5 pb-0.5">
                    launch on March 18
                </span>{" "}
                with a public beta
                <span
                    className="relative mx-px inline-block w-0 align-baseline"
                    aria-hidden="true"
                >
                    <span className="inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-accent" />
                    <span className="absolute -top-5 left-0 rounded-sm bg-accent px-1.5 py-0.5 text-[10px] leading-none font-semibold whitespace-nowrap text-on-primary shadow-sm">
                        Priya Sharma
                    </span>
                </span>{" "}
                for existing customers.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
                <Badge variant="warning">2 open comments</Badge>
                <Badge variant="primary">5 versions</Badge>
                <Badge variant="success">All changes saved</Badge>
            </div>
        </Card>
    );
}
