import type { MouseEvent } from "react";
import { FileText } from "lucide-react";
import type { IDocument } from "@/api/types";
import { navigate } from "@/utils/navigate";

type DocumentListProps = {
    documents: readonly IDocument[];
};

/**
 * Opens a document and passes its title to the editor.
 * Ctrl, Cmd and Shift clicks keep their normal browser behaviour.
 * @param event - Link click event.
 * @param document - The clicked document.
 * @returns Nothing.
 */
function openDocument(event: MouseEvent, document: IDocument) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
    }
    event.preventDefault();
    navigate(`/docs/${document.id}`, { title: document.title });
}

/**
 * List of links to the user's documents.
 * @param props - The documents to show.
 * @returns The list.
 */
export function DocumentList({ documents }: DocumentListProps) {
    return (
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {documents.map((document) => (
                <li key={document.id}>
                    <a
                        href={`/docs/${document.id}`}
                        onClick={(event) => openDocument(event, document)}
                        className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                        <FileText className="size-4 shrink-0 text-ink-muted" />
                        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                            {document.title}
                        </span>
                        <span className="shrink-0 text-xs text-ink-muted">
                            {new Date(document.createdAt).toLocaleDateString()}
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
