import { useEffect, useState, type ReactNode } from "react";
import { getUser } from "@/api/apiFunctions";
import { PageLoader } from "@/components/ui/page-loader";
import { navigate } from "@/utils/navigate";

type GuestRouteProps = {
    children: ReactNode;
};

/**
 * Shows its children to visitors and sends logged-in users to their documents.
 * @param props - The page for visitors.
 * @returns The page, or a loader while checking the login.
 */
export function GuestRoute({ children }: GuestRouteProps) {
    const [isGuest, setIsGuest] = useState(false);

    useEffect(() => {
        async function checkUser() {
            try {
                await getUser();
                navigate("/docs", { replace: true });
            } catch {
                setIsGuest(true);
            }
        }

        checkUser();
    }, []);

    return isGuest ? children : <PageLoader />;
}
