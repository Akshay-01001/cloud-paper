import { useState } from "react";
import { ArrowLeft, Download, GitCommitHorizontal, Pencil } from "lucide-react";
import { renameDocument } from "@/api/apiFunctions";
import type { DocAccess, IDocument } from "@/api/types";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LockButton } from "@/components/documents/LockButton";
import { CollaboratorAvatars } from "@/components/Editor/CollaboratorAvatars";
import { DocumentStatus } from "@/components/Editor/DocumentStatus";
import { ModeToggle } from "@/components/Editor/ModeToggle";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import { Button } from "@/components/ui/button";
import { RenameForm } from "@/components/ui/rename-form";
import { cn } from "@/lib/utils";

type EditorHeaderProps = {
    document: IDocument | null;
    access: DocAccess | null;
    canEdit: boolean;
    isEditing: boolean;
    onEditingChange: (isEditing: boolean) => void;
    onDocumentChange: (document: IDocument) => void;
    onError: (message: string) => void;
};

/**
 * Top bar of the editor, with the title, lock button and document mode.
 * @param props - The document, the user's access, and the change handlers.
 * @returns The header.
 */
export function EditorHeader({
    document,
    access,
    canEdit,
    isEditing,
    onEditingChange,
    onDocumentChange,
    onError,
}: EditorHeaderProps) {
    const [isRenaming, setIsRenaming] = useState(false);
    const showRenameForm = isRenaming && canEdit;

    return (
        <header className="flex min-h-14 w-full items-center justify-between gap-4 border-b border-border bg-header px-3 sm:px-4">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-ink-muted hover:text-ink"
                    asChild
                >
                    <a href="/docs" aria-label="Back to documents">
                        <ArrowLeft className="h-4 w-4" />
                    </a>
                </Button>

                <BrandLogo
                    showWordmark={false}
                    size="sm"
                    ringClassName="ring-header"
                    className="hidden shrink-0 sm:inline-flex"
                />

                {document && showRenameForm && (
                    <div className="flex max-w-md min-w-0 flex-1 py-2">
                        <RenameForm
                            label="Document title"
                            title={document.title}
                            onSave={async (title) => {
                                const data = await renameDocument(
                                    document.id,
                                    title,
                                );
                                onDocumentChange(data.document);
                                setIsRenaming(false);
                            }}
                            onCancel={() => setIsRenaming(false)}
                        />
                    </div>
                )}

                {document && !showRenameForm && (
                    <>
                        <div className="flex min-w-0 flex-col">
                            <h1 className="truncate text-sm leading-tight font-semibold text-ink">
                                {document.title}
                            </h1>
                            <DocumentStatus />
                        </div>
                        {canEdit && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 shrink-0 text-ink-muted hover:text-ink"
                                aria-label="Rename document"
                                title="Rename document"
                                onClick={() => setIsRenaming(true)}
                            >
                                <Pencil />
                            </Button>
                        )}
                    </>
                )}
            </div>

            <div
                className={cn(
                    "shrink-0 items-center gap-2 sm:flex sm:gap-2.5",
                    showRenameForm ? "hidden" : "flex",
                )}
            >
                {document && (
                    <ModeToggle
                        isEditing={isEditing}
                        canEdit={canEdit}
                        onChange={onEditingChange}
                    />
                )}

                <CollaboratorAvatars className="hidden sm:flex sm:pr-1" />

                {document && access === "owner" && (
                    <LockButton
                        variant="outline"
                        className="rounded-xl"
                        document={document}
                        onChanged={onDocumentChange}
                        onError={onError}
                    />
                )}

                <ThemeToggleButton />

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Export document"
                    className="hidden rounded-xl sm:inline-flex"
                >
                    <Download className="h-4 w-4" />
                </Button>

                <Button
                    type="button"
                    variant="outline"
                    className="hidden h-9 rounded-xl px-3.5 text-sm font-medium sm:inline-flex"
                >
                    Share
                </Button>

                <Button
                    type="button"
                    aria-label="Save version"
                    className="h-9 rounded-xl px-3 text-sm font-semibold sm:px-4"
                >
                    <GitCommitHorizontal className="h-4 w-4" />
                    <span className="hidden lg:inline">Save version</span>
                </Button>
            </div>
        </header>
    );
}
