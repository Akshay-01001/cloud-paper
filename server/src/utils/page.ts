type PageNode<T> = T & { subPages: PageNode<T>[] };

/**
 * Nests sub-pages inside their parent page.
 * @param pages - All pages of a document, already in order.
 * @param parentPageId - The parent to start from, or null for root pages.
 * @returns The pages under that parent, each with its own sub-pages.
 */
export function buildPageTree<
    T extends { id: string; parentPageId: string | null },
>(pages: T[], parentPageId: string | null = null): PageNode<T>[] {
    return pages
        .filter((page) => page.parentPageId === parentPageId)
        .map((page) => ({ ...page, subPages: buildPageTree(pages, page.id) }));
}
