import { Spinner } from "@/components/ui/spinner";

/**
 * Full-screen loading message.
 * @returns The loader.
 */
export function PageLoader() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-bg text-ink">
            <p role="status" className="flex items-center gap-2">
                <Spinner />
                Loading...
            </p>
        </main>
    );
}
