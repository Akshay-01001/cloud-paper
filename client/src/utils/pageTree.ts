import type { IPageNode } from "@/api/types";

export type DropPosition = "before" | "after" | "inside";

/**
 * Finds a page anywhere in the page tree.
 * @param pages - The root pages.
 * @param pageId - The page to find.
 * @returns The page, or undefined if it is not there.
 */
export function findPage(
    pages: readonly IPageNode[],
    pageId: string | null,
): IPageNode | undefined {
    for (const page of pages) {
        const match =
            page.id === pageId ? page : findPage(page.subPages, pageId);
        if (match) {
            return match;
        }
    }
    return undefined;
}

/**
 * Works out where a dropped page goes.
 * @param pages - The root pages.
 * @param pageId - The dragged page.
 * @param target - The page it was dropped on, or null for the top level.
 * @param position - Where on the target it was dropped.
 * @returns The new parent and the page ids under it in their new order.
 */
export function getDropResult(
    pages: readonly IPageNode[],
    pageId: string,
    target: IPageNode | null,
    position: DropPosition,
) {
    if (!target || position === "inside") {
        const subPageIds = (target?.subPages ?? pages).map((page) => page.id);
        return {
            parentPageId: target?.id ?? null,
            pageIds: [...subPageIds.filter((id) => id !== pageId), pageId],
        };
    }

    const { parentPageId } = target;
    const siblings = parentPageId
        ? (findPage(pages, parentPageId)?.subPages ?? [])
        : pages;
    const pageIds = siblings
        .map((page) => page.id)
        .filter((id) => id !== pageId);
    const targetIndex = pageIds.indexOf(target.id);
    pageIds.splice(
        position === "before" ? targetIndex : targetIndex + 1,
        0,
        pageId,
    );

    return { parentPageId, pageIds };
}
