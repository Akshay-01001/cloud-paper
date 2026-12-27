import { FileText, Plus, Trash2 } from "lucide-react";
import type { IPageNode } from "@/api/types";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export type PageActions = {
    activePageId: string | null;
    busyId: string | null;
    isEditing: boolean;
    onSelect: (pageId: string) => void;
    onAdd: (parentPageId: string | null) => void;
    onDelete: (page: IPageNode) => void;
};

type PageListItemProps = PageActions & {
    page: IPageNode;
    canDelete: boolean;
};

/**
 * One page in the sidebar, with its sub-pages below it.
 * @param props - The page, the open page, and the click handlers.
 * @returns The list item.
 */
export function PageListItem({
    page,
    canDelete,
    ...actions
}: PageListItemProps) {
    const { activePageId, busyId, isEditing, onSelect, onAdd, onDelete } =
        actions;
    const isActive = page.id === activePageId;

    return (
        <li>
            <div
                className={cn(
                    "group flex items-center rounded-lg pr-1 transition-colors",
                    isActive ? "bg-selected" : "hover:bg-surface-muted",
                )}
            >
                <button
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onSelect(page.id)}
                    className={cn(
                        "flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        isActive
                            ? "font-semibold text-ink"
                            : "text-ink-muted group-hover:text-ink",
                    )}
                >
                    {busyId === page.id ? (
                        <Spinner />
                    ) : (
                        <FileText className="size-4 shrink-0" />
                    )}
                    <span className="truncate">{page.title}</span>
                </button>

                {isEditing && (
                    <div className="flex shrink-0 group-focus-within:opacity-100 group-hover:opacity-100 md:opacity-0">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-ink-muted hover:text-ink"
                            aria-label={`Add sub-page to ${page.title}`}
                            title="Add sub-page"
                            disabled={busyId !== null}
                            onClick={() => onAdd(page.id)}
                        >
                            <Plus />
                        </Button>
                        {canDelete && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-ink-muted hover:text-danger"
                                aria-label={`Delete ${page.title}`}
                                title="Delete page"
                                disabled={busyId !== null}
                                onClick={() => onDelete(page)}
                            >
                                <Trash2 />
                            </Button>
                        )}
                    </div>
                )}
            </div>

            {page.subPages.length > 0 && (
                <ul className="mt-0.5 ml-4 space-y-0.5">
                    {page.subPages.map((subPage) => (
                        <PageListItem
                            key={subPage.id}
                            page={subPage}
                            canDelete
                            {...actions}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
}
