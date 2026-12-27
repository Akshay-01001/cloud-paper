import { useState, type DragEvent } from "react";
import { FileText, Pencil, Plus, Trash2 } from "lucide-react";
import type { IPageNode } from "@/api/types";
import { Button } from "@/components/ui/button";
import { RenameForm } from "@/components/ui/rename-form";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { findPage, type DropPosition } from "@/utils/pageTree";

export type PageActions = {
    activePageId: string | null;
    busyId: string | null;
    isEditing: boolean;
    onSelect: (pageId: string) => void;
    onAdd: (parentPageId: string | null) => void;
    onDelete: (page: IPageNode) => void;
    onRename: (pageId: string, title: string) => Promise<void>;
    onMove: (
        pageId: string,
        target: IPageNode | null,
        position: DropPosition,
    ) => void;
};

type PageListItemProps = PageActions & {
    page: IPageNode;
    canDelete: boolean;
    draggedPage: IPageNode | null;
    onDrag: (page: IPageNode | null) => void;
};

const DROP_CLASSES: Record<DropPosition, string> = {
    before: "shadow-[inset_0_2px_0_var(--primary)]",
    after: "shadow-[inset_0_-2px_0_var(--primary)]",
    inside: "ring-2 ring-primary ring-inset",
};

/**
 * Finds where on a row the pointer is: top, bottom or middle.
 * @param event - The drag event of the row.
 * @returns Where a page dropped now would go.
 */
function getDropPosition(event: DragEvent<HTMLDivElement>): DropPosition {
    const { top, height } = event.currentTarget.getBoundingClientRect();
    const offset = (event.clientY - top) / height;
    if (offset < 0.3) {
        return "before";
    }
    return offset > 0.7 ? "after" : "inside";
}

/**
 * One page in the sidebar, with its sub-pages below it.
 * @param props - The page, the open page, the dragged page, and the handlers.
 * @returns The list item.
 */
export function PageListItem({
    page,
    canDelete,
    ...shared
}: PageListItemProps) {
    const { activePageId, busyId, isEditing, draggedPage, onDrag } = shared;
    const [isRenaming, setIsRenaming] = useState(false);
    const [dropPosition, setDropPosition] = useState<DropPosition | null>(null);
    const isActive = page.id === activePageId;
    const canDrop = draggedPage !== null && !findPage([draggedPage], page.id);

    /**
     * Moves the dragged page to where it was dropped.
     * @param event - Drop event.
     * @returns Nothing.
     */
    function handleDrop(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setDropPosition(null);
        if (canDrop) {
            shared.onMove(draggedPage.id, page, getDropPosition(event));
        }
    }

    return (
        <li>
            {isRenaming && isEditing ? (
                <div className="px-1 py-0.5">
                    <RenameForm
                        compact
                        label="Page title"
                        title={page.title}
                        onSave={async (title) => {
                            await shared.onRename(page.id, title);
                            setIsRenaming(false);
                        }}
                        onCancel={() => setIsRenaming(false)}
                    />
                </div>
            ) : (
                <div
                    draggable={isEditing && busyId === null}
                    onDragStart={(event) => {
                        event.dataTransfer.effectAllowed = "move";
                        event.dataTransfer.setData("text/plain", page.title);
                        onDrag(page);
                    }}
                    onDragEnd={() => onDrag(null)}
                    onDragOver={(event) => {
                        if (canDrop) {
                            event.preventDefault();
                            setDropPosition(getDropPosition(event));
                        }
                    }}
                    onDragLeave={() => setDropPosition(null)}
                    onDrop={handleDrop}
                    className={cn(
                        "group relative flex items-center rounded-lg pr-1 transition-colors",
                        isActive ? "bg-selected" : "hover:bg-surface-muted",
                        draggedPage?.id === page.id && "opacity-50",
                        dropPosition && DROP_CLASSES[dropPosition],
                    )}
                >
                    <button
                        type="button"
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => shared.onSelect(page.id)}
                        className={cn(
                            "flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset",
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
                        <div className="flex shrink-0 rounded-lg bg-inherit group-focus-within:opacity-100 group-hover:opacity-100 md:absolute md:right-1 md:opacity-0">
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-ink-muted hover:text-ink"
                                aria-label={`Rename ${page.title}`}
                                title="Rename page"
                                disabled={busyId !== null}
                                onClick={() => setIsRenaming(true)}
                            >
                                <Pencil />
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-ink-muted hover:text-ink"
                                aria-label={`Add sub-page to ${page.title}`}
                                title="Add sub-page"
                                disabled={busyId !== null}
                                onClick={() => shared.onAdd(page.id)}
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
                                    onClick={() => shared.onDelete(page)}
                                >
                                    <Trash2 />
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            )}

            {page.subPages.length > 0 && (
                <ul className="mt-0.5 ml-4 space-y-0.5">
                    {page.subPages.map((subPage) => (
                        <PageListItem
                            key={subPage.id}
                            page={subPage}
                            canDelete
                            {...shared}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
}
