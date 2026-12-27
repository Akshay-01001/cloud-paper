import type { IDocument } from "@/api/types";
import { DocumentListItem } from "@/components/documents/DocumentListItem";

type DocumentListProps = {
    documents: readonly IDocument[];
    onChanged: (document: IDocument) => void;
    onDeleted: () => void;
};

/**
 * List of the user's documents.
 * @param props - The documents, and what to do when one changes or is deleted.
 * @returns The list.
 */
export function DocumentList({
    documents,
    onChanged,
    onDeleted,
}: DocumentListProps) {
    return (
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {documents.map((document) => (
                <DocumentListItem
                    key={document.id}
                    document={document}
                    onChanged={onChanged}
                    onDeleted={onDeleted}
                />
            ))}
        </ul>
    );
}
