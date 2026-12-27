import { useEffect, useState } from "react";
import { getDocuments } from "@/api/apiFunctions";
import type { IDocumentsResponse } from "@/api/types";
import { FormError } from "@/components/auth/FormError";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { DocumentList } from "@/components/documents/DocumentList";
import { NewDocumentForm } from "@/components/documents/NewDocumentForm";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getFormErrors } from "@/utils/formErrors";

/**
 * Lists the logged-in user's documents, one page at a time.
 * @returns The documents page.
 */
export function DocumentsPage() {
    const [page, setPage] = useState(1);
    const [retryCount, setRetryCount] = useState(0);
    const [data, setData] = useState<IDocumentsResponse | null>(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadDocuments() {
            setIsLoading(true);
            setError("");

            try {
                setData(await getDocuments(page));
            } catch (error) {
                setError(getFormErrors(error).form);
            } finally {
                setIsLoading(false);
            }
        }

        loadDocuments();
    }, [page, retryCount]);

    const totalPages = data?.pagination.totalPages ?? 0;

    return (
        <div className="min-h-screen bg-bg text-ink">
            <header className="flex h-14 items-center justify-between border-b border-border bg-header px-4">
                <BrandLogo size="sm" ringClassName="ring-header" />
                <ThemeToggleButton />
            </header>

            <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10">
                <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
                <NewDocumentForm />

                {error && (
                    <div className="space-y-3">
                        <FormError id="documents-error" message={error} />
                        <Button
                            variant="outline"
                            onClick={() => setRetryCount((prev) => prev + 1)}
                        >
                            Try again
                        </Button>
                    </div>
                )}

                {isLoading && !data && (
                    <p
                        role="status"
                        className="flex items-center gap-2 text-sm text-ink-muted"
                    >
                        <Spinner />
                        Loading documents...
                    </p>
                )}

                {!error && data?.documents.length === 0 && (
                    <p className="text-sm text-ink-muted">
                        No documents yet. Add a title above to create your first
                        one.
                    </p>
                )}

                {!error && data && data.documents.length > 0 && (
                    <DocumentList documents={data.documents} />
                )}

                {!error && totalPages > 1 && (
                    <nav
                        aria-label="Document list pages"
                        className="flex items-center justify-between"
                    >
                        <Button
                            variant="outline"
                            disabled={isLoading || page === 1}
                            onClick={() => setPage(page - 1)}
                        >
                            Previous
                        </Button>
                        <span className="flex items-center gap-2 text-sm text-ink-muted">
                            {isLoading && <Spinner />}
                            Page {page} of {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            disabled={isLoading || page >= totalPages}
                            onClick={() => setPage(page + 1)}
                        >
                            Next
                        </Button>
                    </nav>
                )}
            </main>
        </div>
    );
}
