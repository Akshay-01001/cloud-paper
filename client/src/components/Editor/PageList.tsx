import { Plus } from "lucide-react";
import type { IPageNode } from "@/api/types";
import { FormError } from "@/components/auth/FormError";
import {
    PageListItem,
    type PageActions,
} from "@/components/Editor/PageListItem";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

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

            <ul className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-3">
                {pages.map((page) => (
                    <PageListItem
                        key={page.id}
                        page={page}
                        canDelete={pages.length > 1}
                        {...actions}
                    />
                ))}
            </ul>
        </nav>
    );
}
