import { useEffect, useState } from "react";
import {
    createPage,
    deletePage,
    getDocument,
    getPages,
    reorderPages,
    updatePage,
} from "@/api/apiFunctions";
import type { DocAccess, IDocument, IPageNode } from "@/api/types";
import { FormError } from "@/components/auth/FormError";
import Editor from "@/components/Editor/Editor";
import { EditorHeader } from "@/components/Editor/EditorHeader";
import { PageList } from "@/components/Editor/PageList";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/utils/formErrors";
import { findPage, getDropResult, type DropPosition } from "@/utils/pageTree";

type EditorPageProps = {
    docId: string;
};

/**
 * Explains why the document can't be edited.
 * @param access - The user's access to the document.
 * @returns The message to show.
 */
function getReadOnlyReason(access: DocAccess | null): string {
    if (access === "read") {
        return "You only have read-only access to this document.";
    }
    if (access === "owner") {
        return "This document is locked. Unlock it to make changes.";
    }
    return "This document is locked. Only the owner can unlock it.";
}

/**
 * Editor screen: header on top, page list on the left, document on the right.
 * @param props - The id of the document to open.
 * @returns The editor screen.
 */
export function EditorPage({ docId }: EditorPageProps) {
    const [document, setDocument] = useState<IDocument | null>(null);
    const [access, setAccess] = useState<DocAccess | null>(null);
    const [pages, setPages] = useState<IPageNode[] | null>(null);
    const [activePageId, setActivePageId] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(true);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [loadError, setLoadError] = useState("");
    const [headerError, setHeaderError] = useState("");
    const [actionError, setActionError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        async function loadDocument() {
            setLoadError("");

            try {
                const [details, { pages }] = await Promise.all([
                    getDocument(docId),
                    getPages(docId),
                ]);
                setDocument(details.document);
                setAccess(details.access);
                setPages(pages);
                setActivePageId(pages[0]?.id ?? null);
            } catch (error) {
                setLoadError(getErrorMessage(error));
            }
        }

        loadDocument();
    }, [docId, retryCount]);

    const canEdit = access !== "read" && document?.isLocked === false;
    const isEditMode = canEdit && isEditing;

    /**
     * Reloads the page list, and opens the first page if the open one is gone.
     * @returns Nothing.
     */
    async function reloadPages() {
        const data = await getPages(docId);
        setPages(data.pages);
        setActivePageId((current) =>
            findPage(data.pages, current)
                ? current
                : (data.pages[0]?.id ?? null),
        );
    }

    /**
     * Runs a page change with a loader, then reloads the page list.
     * @param busyId - The page to show the loader on, or "new".
     * @param change - The API calls to make.
     * @returns Nothing.
     */
    async function changePages(busyId: string, change: () => Promise<void>) {
        setActionError("");
        setBusyId(busyId);

        try {
            await change();
        } catch (error) {
            setActionError(getErrorMessage(error));
        }

        try {
            await reloadPages();
        } catch (error) {
            setActionError(getErrorMessage(error));
        } finally {
            setBusyId(null);
        }
    }

    /**
     * Creates a page, or a sub-page when a parent is given, and opens it.
     * @param parentPageId - The parent page, or null for a root page.
     * @returns Nothing.
     */
    function handleAddPage(parentPageId: string | null) {
        changePages(parentPageId ?? "new", async () => {
            const { page } = await createPage(docId, { parentPageId });
            setActivePageId(page.id);
        });
    }

    /**
     * Asks for confirmation, then deletes a page and its sub-pages.
     * @param page - The page to delete.
     * @returns Nothing.
     */
    function handleDeletePage(page: IPageNode) {
        const message = page.subPages.length
            ? `Delete "${page.title}" and all of its sub-pages?`
            : `Delete "${page.title}"?`;
        if (window.confirm(message)) {
            changePages(page.id, async () => {
                await deletePage(docId, page.id);
            });
        }
    }

    /**
     * Renames a page. Errors are shown by the rename form.
     * @param pageId - The page to rename.
     * @param title - The new title.
     * @returns Nothing.
     */
    async function handleRenamePage(pageId: string, title: string) {
        await updatePage(docId, pageId, { title });
        await reloadPages();
    }

    /**
     * Moves a dragged page to where it was dropped.
     * @param pageId - The dragged page.
     * @param target - The page it was dropped on, or null for the top level.
     * @param position - Before, after or inside the target.
     * @returns Nothing.
     */
    function handleMovePage(
        pageId: string,
        target: IPageNode | null,
        position: DropPosition,
    ) {
        const allPages = pages ?? [];
        const currentParentId = findPage(allPages, pageId)?.parentPageId;
        const { parentPageId, pageIds } = getDropResult(
            allPages,
            pageId,
            target,
            position,
        );

        changePages(pageId, async () => {
            if (parentPageId !== currentParentId) {
                await updatePage(docId, pageId, { parentPageId });
            }
            await reorderPages(docId, { parentPageId, pageIds });
        });
    }

    return (
        <div className="flex h-dvh flex-col overflow-hidden bg-bg text-ink">
            <EditorHeader
                document={document}
                access={access}
                canEdit={canEdit}
                isEditing={isEditMode}
                onEditingChange={setIsEditing}
                onDocumentChange={setDocument}
                onError={setHeaderError}
            />

            {document && !canEdit && (
                <p
                    role="status"
                    className="border-b border-border bg-surface-muted px-4 py-2 text-sm text-ink"
                >
                    {getReadOnlyReason(access)}
                </p>
            )}
            {headerError && (
                <div className="border-b border-border px-4 py-2">
                    <FormError id="header-error" message={headerError} />
                </div>
            )}

            {pages ? (
                <div className="flex min-h-0 flex-1 flex-col md:flex-row">
                    <PageList
                        pages={pages}
                        activePageId={activePageId}
                        busyId={busyId}
                        isEditing={isEditMode}
                        error={actionError}
                        onSelect={setActivePageId}
                        onAdd={handleAddPage}
                        onDelete={handleDeletePage}
                        onRename={handleRenamePage}
                        onMove={handleMovePage}
                    />
                    <main className="min-h-0 min-w-0 flex-1">
                        {activePageId ? (
                            <Editor
                                documentId={activePageId}
                                editable={isEditMode}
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
                            Loading document...
                        </p>
                    )}
                </main>
            )}
        </div>
    );
}
