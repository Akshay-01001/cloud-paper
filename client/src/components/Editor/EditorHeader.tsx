import { ArrowLeft, Download, GitCommitHorizontal } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
    CollaboratorAvatars,
    type Collaborator,
} from "@/components/Editor/CollaboratorAvatars";
import { DocumentStatus } from "@/components/Editor/DocumentStatus";
import { ModeToggle } from "@/components/Editor/ModeToggle";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import { Button } from "@/components/ui/button";

type EditorHeaderProps = {
    title?: string;
    statusLabel?: string;
    backHref?: string;
    collaborators?: readonly Collaborator[];
    isEditing: boolean;
    onEditingChange: (isEditing: boolean) => void;
};

export function EditorHeader({
    title = "Q1 product launch plan",
    statusLabel = "All changes saved",
    backHref = "/",
    collaborators,
    isEditing,
    onEditingChange,
}: EditorHeaderProps) {
    return (
        <header className="flex h-14 w-full items-center justify-between gap-4 border-b border-border bg-header px-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-ink-muted hover:text-ink"
                    asChild
                >
                    <a href={backHref} aria-label="Back to documents">
                        <ArrowLeft className="h-4 w-4" />
                    </a>
                </Button>

                <BrandLogo
                    showWordmark={false}
                    size="sm"
                    ringClassName="ring-header"
                    className="shrink-0"
                />

                <div className="flex min-w-0 flex-col">
                    <h1 className="truncate text-sm leading-tight font-semibold text-ink">
                        {title}
                    </h1>
                    <DocumentStatus label={statusLabel} />
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                <ModeToggle isEditing={isEditing} onChange={onEditingChange} />

                <CollaboratorAvatars
                    collaborators={collaborators}
                    className="hidden sm:flex sm:pr-1"
                />

                <ThemeToggleButton />

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Export document"
                    className="rounded-xl"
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
                    className="h-9 rounded-xl px-3 text-sm font-semibold sm:px-4"
                >
                    <GitCommitHorizontal className="h-4 w-4" />
                    <span className="hidden sm:inline">Save version</span>
                </Button>
            </div>
        </header>
    );
}
