import { useEffect, useState } from "react";
import { createPage, deletePage, getPages } from "@/api/apiFunctions";
import type { IPageNode } from "@/api/types";
import { FormError } from "@/components/auth/FormError";
import Editor from "@/components/Editor/Editor";
import { EditorHeader } from "@/components/Editor/EditorHeader";
import { PageList } from "@/components/Editor/PageList";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getFormErrors } from "@/utils/formErrors";

type EditorPageProps = {
    docId: string;
};

/**
 * Picks the message to show for a failed page request.
 * @param error - The error thrown by the request.
 * @returns The first error message.
 */
function getErrorMessage(error: unknown): string {
    return Object.values(getFormErrors(error))[0];
}

/**
 * Editor screen: header on top, page list on the left, document on the right.
 * @param props - The id of the document to open.
 * @returns The editor screen.
 */
export function EditorPage({ docId }: EditorPageProps) {
    const [title] = useState<string>(
        () => window.history.state?.title ?? "Document",
    );
    const [pages, setPages] = useState<IPageNode[] | null>(null);
    const [activePageId, setActivePageId] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(true);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [loadError, setLoadError] = useState("");
    const [actionError, setActionError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        async function loadPages() {
            setLoadError("");

            try {
                const data = await getPages(docId);
                setPages(data.pages);
                setActivePageId(data.pages[0]?.id ?? null);
            } catch (error) {
                setLoadError(getErrorMessage(error));
            }
        }

        loadPages();
    }, [docId, retryCount]);

    /**
     * Creates a page, or a sub-page when a parent is given, and opens it.
     * @param parentPageId - The parent page, or null for a root page.
     * @returns Nothing.
     */
    async function handleAddPage(parentPageId: string | null) {
        setActionError("");
        setBusyId(parentPageId ?? "new");

        try {
            const { page } = await createPage(docId, { parentPageId });
            const data = await getPages(docId);
            setPages(data.pages);
            setActivePageId(page.id);
        } catch (error) {
            setActionError(getErrorMessage(error));
        } finally {
            setBusyId(null);
        }
    }

    /**
     * Asks for confirmation, then deletes a page and its sub-pages.
     * @param page - The page to delete.
     * @returns Nothing.
     */
    async function handleDeletePage(page: IPageNode) {
        const message = page.subPages.length
            ? `Delete "${page.title}" and all of its sub-pages?`
            : `Delete "${page.title}"?`;
        if (!window.confirm(message)) {
            return;
        }

        setActionError("");
        setBusyId(page.id);

        try {
            const { deletedPageIds } = await deletePage(docId, page.id);
            const data = await getPages(docId);
            setPages(data.pages);
            setActivePageId((current) =>
                current && deletedPageIds.includes(current)
                    ? (data.pages[0]?.id ?? null)
                    : current,
            );
        } catch (error) {
            setActionError(getErrorMessage(error));
        } finally {
            setBusyId(null);
        }
    }

    return (
        <div className="flex h-dvh flex-col overflow-hidden bg-bg text-ink">
            <EditorHeader
                title={title}
                backHref="/docs"
                isEditing={isEditing}
                onEditingChange={setIsEditing}
            />

            {pages ? (
                <div className="flex min-h-0 flex-1 flex-col md:flex-row">
                    <PageList
                        pages={pages}
                        activePageId={activePageId}
                        busyId={busyId}
                        isEditing={isEditing}
                        error={actionError}
                        onSelect={setActivePageId}
                        onAdd={handleAddPage}
                        onDelete={handleDeletePage}
                    />
                    <main className="min-h-0 min-w-0 flex-1">
                        {activePageId ? (
                            <Editor
                                documentId={activePageId}
                                editable={isEditing}
                            />
                        ) : (
                            <p className="p-6 text-sm text-ink-muted">
                                No pages yet. Add one to start writing.
                            </p>
                        )}
                    </main>
                </div>
            ) : (
                <main className="flex flex-1 flex-col items-center justify-center gap-4">
                    {loadError ? (
                        <>
                            <FormError id="load-error" message={loadError} />
                            <Button
                                onClick={() =>
                                    setRetryCount((prev) => prev + 1)
                                }
                            >
                                Try again
                            </Button>
                        </>
                    ) : (
                        <p role="status" className="flex items-center gap-2">
                            <Spinner />
                            Loading pages...
                        </p>
                    )}
                </main>
            )}
        </div>
    );
}
