type PageLink = {
    id: string;
    parentPageId: string | null;
};

type PageNode<T> = T & { subPages: PageNode<T>[] };

/**
 * Nests sub-pages inside their parent page.
 * @param pages - All pages of a document, already in order.
 * @param parentPageId - The parent to start from, or null for root pages.
 * @returns The pages under that parent, each with its own sub-pages.
 */
export function buildPageTree<T extends PageLink>(
    pages: T[],
    parentPageId: string | null = null,
): PageNode<T>[] {
    return pages
        .filter((page) => page.parentPageId === parentPageId)
        .map((page) => ({ ...page, subPages: buildPageTree(pages, page.id) }));
}

/**
 * Finds a page and every sub-page below it.
 * @param pages - All pages of a document.
 * @param pageId - The page to start from.
 * @returns The ids, starting with the page itself.
 */
export function getPageBranchIds(pages: PageLink[], pageId: string): string[] {
    const branchIds = [pageId];
    for (const id of branchIds) {
        const subPages = pages.filter((page) => page.parentPageId === id);
        branchIds.push(...subPages.map((page) => page.id));
    }
    return branchIds;
}

/**
 * Finds the number for a new last page under a parent.
 * @param pages - All pages of a document.
 * @param parentPageId - The parent page, or null for root pages.
 * @returns The next page number.
 */
export function getNextPageNumber(
    pages: (PageLink & { pageNumber: number })[],
    parentPageId: string | null,
): number {
    const numbers = pages
        .filter((page) => page.parentPageId === parentPageId)
        .map((page) => page.pageNumber);
    return Math.max(0, ...numbers) + 1;
}
