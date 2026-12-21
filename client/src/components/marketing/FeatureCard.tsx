import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

type FeatureCardProps = {
    illustration: ReactNode;
    title: string;
    description: string;
};

export function FeatureCard({
    illustration,
    title,
    description,
}: FeatureCardProps) {
    return (
        <Card className="flex h-full flex-col gap-5 rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
            {illustration}
            <div className="space-y-2 px-1 pb-1">
                <h3 className="text-lg font-bold tracking-tight text-ink">
                    {title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                    {description}
                </p>
            </div>
        </Card>
    );
}
