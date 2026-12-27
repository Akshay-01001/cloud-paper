import { useDrop } from "react-dnd";
import {
    PAGE_DRAG_TYPE,
    type PageActions,
    type PageDragItem,
} from "@/components/Editor/PageListItem";
import { cn } from "@/lib/utils";

type PageDropAreaProps = Pick<PageActions, "onMove">;

/**
 * Empty space below the page list. A page dropped here moves to the top level.
 * @param props - The move handler.
 * @returns The drop area.
 */
export function PageDropArea({ onMove }: PageDropAreaProps) {
    const [{ isDragging, isOver }, drop] = useDrop({
        accept: PAGE_DRAG_TYPE,
        drop: (item: PageDragItem) => onMove(item.page.id, null, "inside"),
        collect: (monitor) => ({
            isDragging: monitor.canDrop(),
            isOver: monitor.isOver(),
        }),
    });

    return (
        <div
            ref={(node) => {
                drop(node);
            }}
            className={cn(
                "mt-1 min-h-10 flex-1 rounded-lg px-2.5 py-2 text-xs text-ink-muted",
                isDragging && "border border-dashed border-border",
                isOver && "border-primary bg-selected text-ink",
            )}
        >
            {isDragging && "Drop here to move to the top level"}
        </div>
    );
}
