import { useState, type DragEvent } from "react";
import { Plus } from "lucide-react";
import type { IPageNode } from "@/api/types";
import { FormError } from "@/components/auth/FormError";
import {
    PageListItem,
    type PageActions,
} from "@/components/Editor/PageListItem";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type PageListProps = PageActions & {
    pages: readonly IPageNode[];
    error: string;
};

/**
 * Sidebar that lists the pages of a document.
 * @param props - The pages, the open page, an error, and the click handlers.
 * @returns The page list.
 */
export function PageList({ pages, error, ...actions }: PageListProps) {
    const { busyId, isEditing, onAdd } = actions;
    const [draggedPage, setDraggedPage] = useState<IPageNode | null>(null);
    const [isOverEnd, setIsOverEnd] = useState(false);

    /**
     * Moves the dragged page to the end of the top level.
     * @param event - Drop event.
     * @returns Nothing.
     */
    function handleDropAtEnd(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setIsOverEnd(false);
        if (draggedPage) {
            actions.onMove(draggedPage.id, null, "inside");
        }
    }

    return (
        <nav
            aria-label="Pages"
            className="flex max-h-44 w-full shrink-0 flex-col border-b border-border bg-surface md:max-h-none md:w-64 md:border-r md:border-b-0"
        >
            <div className="flex h-12 shrink-0 items-center justify-between pr-2 pl-4">
                <h2 className="text-xs font-semibold text-ink-muted">Pages</h2>
                {isEditing && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-ink-muted hover:text-ink"
                        aria-label="Add page"
                        title="Add page"
                        disabled={busyId !== null}
                        onClick={() => onAdd(null)}
                    >
                        {busyId === "new" ? <Spinner /> : <Plus />}
                    </Button>
                )}
            </div>

            <div className="px-4">
                <FormError id="pages-error" message={error} />
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-2 pb-3">
                <ul className="space-y-0.5">
                    {pages.map((page) => (
                        <PageListItem
                            key={page.id}
                            page={page}
                            canDelete={pages.length > 1}
                            draggedPage={draggedPage}
                            onDrag={setDraggedPage}
                            {...actions}
                        />
                    ))}
                </ul>
                <div
                    onDragOver={(event) => {
                        if (draggedPage) {
                            event.preventDefault();
                            setIsOverEnd(true);
                        }
                    }}
                    onDragLeave={() => setIsOverEnd(false)}
                    onDrop={handleDropAtEnd}
                    className={cn(
                        "mt-1 min-h-10 flex-1 rounded-lg px-2.5 py-2 text-xs text-ink-muted",
                        draggedPage && "border border-dashed border-border",
                        isOverEnd && "border-primary bg-selected text-ink",
                    )}
                >
                    {draggedPage && "Drop here to move to the top level"}
                </div>
            </div>
        </nav>
    );
}
