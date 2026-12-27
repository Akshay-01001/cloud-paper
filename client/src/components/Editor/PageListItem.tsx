import { useRef, useState } from "react";
import { FileText, Pencil, Plus, Trash2 } from "lucide-react";
import { useDrag, useDrop } from "react-dnd";
import type { IPageNode } from "@/api/types";
import { Button } from "@/components/ui/button";
import { RenameForm } from "@/components/ui/rename-form";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { findPage, type DropPosition } from "@/utils/pageTree";

export const PAGE_DRAG_TYPE = "page";

export type PageDragItem = {
    page: IPageNode;
};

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
};

const DROP_CLASSES: Record<DropPosition, string> = {
    before: "shadow-[inset_0_2px_0_var(--primary)]",
    after: "shadow-[inset_0_-2px_0_var(--primary)]",
    inside: "ring-2 ring-primary ring-inset",
};

/**
 * Finds which part of a row the pointer is on: top, bottom or middle.
 * @param row - The row element.
 * @param pointerY - The pointer's distance from the top of the window.
 * @returns Where a page dropped now would go.
 */
function getDropPosition(row: HTMLElement, pointerY: number): DropPosition {
    const { top, height } = row.getBoundingClientRect();
    const offset = (pointerY - top) / height;
    if (offset < 0.3) {
        return "before";
    }
    return offset > 0.7 ? "after" : "inside";
}

/**
 * One page in the sidebar, with its sub-pages below it.
 * @param props - The page, the open page, and the handlers.
 * @returns The list item.
 */
export function PageListItem({
    page,
    canDelete,
    ...shared
}: PageListItemProps) {
    const { activePageId, busyId, isEditing } = shared;
    const [isRenaming, setIsRenaming] = useState(false);
    const [dropPosition, setDropPosition] = useState<DropPosition>("inside");
    const rowRef = useRef<HTMLDivElement>(null);
    const isActive = page.id === activePageId;

    const [{ isDragging }, drag] = useDrag({
        type: PAGE_DRAG_TYPE,
        item: { page },
        canDrag: isEditing && busyId === null,
        collect: (monitor) => ({ isDragging: monitor.isDragging() }),
    });

    const [{ isDropTarget }, drop] = useDrop({
        accept: PAGE_DRAG_TYPE,
        canDrop: (item: PageDragItem) => !findPage([item.page], page.id),
        hover: (_item, monitor) => {
            const pointer = monitor.getClientOffset();
            if (rowRef.current && pointer) {
                setDropPosition(getDropPosition(rowRef.current, pointer.y));
            }
        },
        drop: (item, monitor) => {
            const pointer = monitor.getClientOffset();
            if (rowRef.current && pointer) {
                const position = getDropPosition(rowRef.current, pointer.y);
                shared.onMove(item.page.id, page, position);
            }
        },
        collect: (monitor) => ({
            isDropTarget: monitor.isOver() && monitor.canDrop(),
        }),
    });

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
                    ref={(node) => {
                        rowRef.current = node;
                        drag(drop(node));
                    }}
                    className={cn(
                        "group relative flex items-center rounded-lg pr-1 transition-colors",
                        isActive ? "bg-selected" : "hover:bg-surface-muted",
                        isDragging && "opacity-50",
                        isDropTarget && DROP_CLASSES[dropPosition],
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
