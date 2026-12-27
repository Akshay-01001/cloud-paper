import { useEffect, useState, type ReactNode } from "react";
import { isAxiosError } from "axios";
import { getUser } from "@/api/apiFunctions";
import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/ui/page-loader";

type ProtectedRouteProps = {
    children: ReactNode;
};

/**
 * Shows its children only to logged-in users.
 * The API client sends logged-out users to the sign-in page.
 * @param props - The page to protect.
 * @returns The page, a loading message, or a retry message.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const [status, setStatus] = useState<"loading" | "ready" | "error">(
        "loading",
    );

    useEffect(() => {
        async function checkUser() {
            try {
                await getUser();
                setStatus("ready");
            } catch (error) {
                if (isAxiosError(error) && error.response?.status === 401) {
                    return;
                }
                console.error(error);
                setStatus("error");
            }
        }

        checkUser();
    }, []);

    if (status === "ready") {
        return children;
    }

    if (status === "loading") {
        return <PageLoader />;
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg text-ink">
            <p role="alert">We couldn't load your account.</p>
            <Button onClick={() => window.location.reload()}>Try again</Button>
        </main>
    );
}
