import { useState } from "react";
import { FileText, Lock, Pencil, Trash2 } from "lucide-react";
import { deleteDocument, renameDocument } from "@/api/apiFunctions";
import type { IDocument } from "@/api/types";
import { FormError } from "@/components/auth/FormError";
import { LockButton } from "@/components/documents/LockButton";
import { Button } from "@/components/ui/button";
import { RenameForm } from "@/components/ui/rename-form";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/utils/formErrors";

type DocumentListItemProps = {
    document: IDocument;
    onChanged: (document: IDocument) => void;
    onDeleted: () => void;
};

/**
 * One document in the list, with rename, lock and delete buttons.
 * @param props - The document, and what to do when it changes or is deleted.
 * @returns The list item.
 */
export function DocumentListItem({
    document,
    onChanged,
    onDeleted,
}: DocumentListItemProps) {
    const [isRenaming, setIsRenaming] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState("");
    const Icon = document.isLocked ? Lock : FileText;

    /**
     * Asks for confirmation, then deletes the document.
     * @returns Nothing.
     */
    async function handleDelete() {
        if (!window.confirm(`Delete "${document.title}" and all its pages?`)) {
            return;
        }

        setError("");
        setIsDeleting(true);

        try {
            await deleteDocument(document.id);
            onDeleted();
        } catch (error) {
            setError(getErrorMessage(error));
            setIsDeleting(false);
        }
    }

    if (isRenaming) {
        return (
            <li className="flex min-h-12 items-center px-4 py-2">
                <RenameForm
                    label="Document title"
                    title={document.title}
                    onSave={async (title) => {
                        const data = await renameDocument(document.id, title);
                        onChanged(data.document);
                        setIsRenaming(false);
                    }}
                    onCancel={() => setIsRenaming(false)}
                />
            </li>
        );
    }

    return (
        <li>
            <div className="flex items-center pr-2 transition-colors hover:bg-surface-muted">
                <a
                    href={`/docs/${document.id}`}
                    className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                >
                    <Icon className="size-4 shrink-0 text-ink-muted" />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                        {document.title}
                    </span>
                    <span className="hidden shrink-0 text-xs text-ink-muted sm:inline">
                        {new Date(document.createdAt).toLocaleDateString()}
                    </span>
                </a>

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-ink-muted hover:text-ink"
                    aria-label="Rename document"
                    title="Rename document"
                    disabled={document.isLocked || isDeleting}
                    onClick={() => {
                        setError("");
                        setIsRenaming(true);
                    }}
                >
                    <Pencil />
                </Button>
                <LockButton
                    variant="ghost"
                    className="h-8 w-8 text-ink-muted hover:text-ink"
                    document={document}
                    onChanged={onChanged}
                    onError={setError}
                />
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-ink-muted hover:text-danger"
                    aria-label="Delete document"
                    title="Delete document"
                    disabled={isDeleting}
                    onClick={handleDelete}
                >
                    {isDeleting ? <Spinner /> : <Trash2 />}
                </Button>
            </div>

            {error && (
                <div className="px-4 pb-3">
                    <FormError id={`error-${document.id}`} message={error} />
                </div>
            )}
        </li>
    );
}
