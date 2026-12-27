import { useEffect, useState } from "react";
import { GuestRoute } from "@/components/auth/GuestRoute";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { SignInPage } from "@/pages/auth/SignInPage";
import { SignUpPage } from "@/pages/auth/SignUpPage";
import { DocumentsPage } from "@/pages/documents/DocumentsPage";
import { EditorPage } from "@/pages/editor/EditorPage";
import { HomePage } from "@/pages/marketing/HomePage";

const APP_PATHS = new Set(["/", "/sign-in", "/sign-up", "/docs"]);

function normalizePath(pathname: string) {
    if (pathname.length > 1 && pathname.endsWith("/")) {
        return pathname.slice(0, -1);
    }
    return pathname || "/";
}

function getPathname() {
    return typeof window === "undefined"
        ? "/"
        : normalizePath(window.location.pathname);
}

/**
 * Picks the page a visitor sees.
 * @param pathname - The current path.
 * @returns The sign-up, sign-in or home page.
 */
function getGuestPage(pathname: string) {
    if (pathname === "/sign-up") {
        return <SignUpPage />;
    }
    if (pathname === "/sign-in") {
        return <SignInPage />;
    }
    return <HomePage />;
}

export default function App() {
    const [pathname, setPathname] = useState(getPathname);

    useEffect(() => {
        const handlePopState = () => {
            setPathname(getPathname());
        };

        const handleClick = (event: MouseEvent) => {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const target = event.target;
            if (!(target instanceof Element)) {
                return;
            }

            const anchor = target.closest("a[href]");
            if (!(anchor instanceof HTMLAnchorElement)) {
                return;
            }

            if (anchor.hasAttribute("download")) {
                return;
            }

            if (anchor.target && anchor.target !== "_self") {
                return;
            }

            const url = new URL(anchor.href);
            if (url.origin !== window.location.origin) {
                return;
            }

            const nextPath = normalizePath(url.pathname);
            if (!APP_PATHS.has(nextPath) && !nextPath.startsWith("/docs/")) {
                return;
            }

            const currentPath = getPathname();
            if (nextPath === currentPath && url.hash) {
                return;
            }

            if (nextPath === currentPath && !url.hash) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }

            event.preventDefault();
            window.history.pushState({}, "", `${nextPath}${url.hash}`);
            setPathname(nextPath);
            window.scrollTo({ top: 0, behavior: "instant" });
        };

        window.addEventListener("popstate", handlePopState);
        document.addEventListener("click", handleClick);
        return () => {
            window.removeEventListener("popstate", handlePopState);
            document.removeEventListener("click", handleClick);
        };
    }, []);

    if (pathname === "/docs" || pathname.startsWith("/docs/")) {
        const docId = pathname.split("/")[2];

        return (
            <ProtectedRoute>
                {docId ? (
                    <EditorPage key={docId} docId={docId} />
                ) : (
                    <DocumentsPage />
                )}
            </ProtectedRoute>
        );
    }

    return <GuestRoute>{getGuestPage(pathname)}</GuestRoute>;
}
