import { ArrowUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type CommentReply = {
    id: string;
    author: string;
    initials: string;
    avatarClassName: string;
    message: string;
};

export type CommentThread = {
    id: string;
    author: string;
    initials: string;
    avatarClassName: string;
    timestamp: string;
    quote: string;
    message: string;
    replies?: readonly CommentReply[];
};

type CommentThreadCardProps = {
    thread: CommentThread;
    className?: string;
};

export function CommentThreadCard({
    thread,
    className,
}: CommentThreadCardProps) {
    return (
        <article
            className={cn(
                "rounded-xl border border-border bg-surface-muted/35 p-3.5",
                className,
            )}
        >
            <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                    <span
                        className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-on-primary select-none",
                            thread.avatarClassName,
                        )}
                    >
                        {thread.initials}
                    </span>
                    <div className="min-w-0">
                        <p className="truncate text-xs leading-tight font-semibold text-ink">
                            {thread.author}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-tight text-ink-faint">
                            {thread.timestamp}
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 shrink-0 gap-1 rounded-lg px-2 text-[11px] font-medium text-ink-muted hover:text-ink"
                >
                    <Check className="h-3 w-3" />
                    <span>Resolve</span>
                </Button>
            </div>

            <blockquote className="mt-3 truncate rounded-lg bg-comment-quote px-2.5 py-1.5 text-xs text-ink">
                &ldquo;{thread.quote}&rdquo;
            </blockquote>

            <p className="mt-2.5 text-xs leading-relaxed text-ink">
                {thread.message}
            </p>

            {thread.replies && thread.replies.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-border-subtle pt-3">
                    {thread.replies.map((reply) => (
                        <div key={reply.id} className="flex items-start gap-2">
                            <span
                                className={cn(
                                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold text-on-primary select-none",
                                    reply.avatarClassName,
                                )}
                            >
                                {reply.initials}
                            </span>
                            <p className="text-xs leading-relaxed text-ink-muted">
                                <span className="font-semibold text-ink">
                                    {reply.author}
                                </span>{" "}
                                {reply.message}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-3 flex items-center gap-2">
                <Input
                    type="text"
                    placeholder="Reply..."
                    aria-label={`Reply to ${thread.author}`}
                    className="h-9 rounded-lg bg-input px-3 text-xs"
                />
                <Button
                    type="button"
                    size="icon"
                    aria-label="Send reply"
                    className="h-9 w-9 shrink-0 rounded-lg"
                >
                    <ArrowUp className="h-4 w-4" />
                </Button>
            </div>
        </article>
    );
}
