import {
    CommentThreadCard,
    type CommentThread,
} from "@/components/Editor/CommentThreadCard";
import { RightPanelTabs } from "@/components/Editor/RightPanelTabs";
import { cn } from "@/lib/utils";

const SAMPLE_THREADS: readonly CommentThread[] = [
    {
        id: "thread-1",
        author: "Priya Sharma",
        initials: "PS",
        avatarClassName: "bg-avatar-priya",
        timestamp: "10 min ago",
        quote: "launch on March 18",
        message: "Can we confirm this date with the infra team first?",
        replies: [
            {
                id: "reply-1",
                author: "Arjun Mehta",
                initials: "AM",
                avatarClassName: "bg-avatar-arjun",
                message: "Infra is fine with it. Locking it in.",
            },
        ],
    },
    {
        id: "thread-2",
        author: "Arjun Mehta",
        initials: "AM",
        avatarClassName: "bg-avatar-arjun",
        timestamp: "1 hour ago",
        quote: "public beta for existing customers",
        message:
            "Should we invite waitlist users in wave two or open sign-up right away?",
    },
];

type EditorRightPanelProps = {
    threads?: readonly CommentThread[];
    className?: string;
};

export function EditorRightPanel({
    threads = SAMPLE_THREADS,
    className,
}: EditorRightPanelProps) {
    return (
        <aside
            aria-label="Comments and history"
            className={cn(
                "flex w-full shrink-0 flex-col border-t border-border bg-surface lg:w-[340px] lg:border-t-0 lg:border-l",
                className,
            )}
        >
            <RightPanelTabs />

            <div className="flex items-center gap-4 border-b border-border-subtle px-4 pt-3 pb-2 text-xs">
                <button
                    type="button"
                    className="relative cursor-pointer pb-1 font-semibold text-ink"
                >
                    Open &middot; {threads.length}
                    <span
                        className="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-primary"
                        aria-hidden="true"
                    />
                </button>
                <button
                    type="button"
                    className="cursor-pointer pb-1 font-medium text-ink-muted transition-colors hover:text-ink"
                >
                    Resolved &middot; 1
                </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {threads.map((thread) => (
                    <CommentThreadCard key={thread.id} thread={thread} />
                ))}
            </div>
        </aside>
    );
}
