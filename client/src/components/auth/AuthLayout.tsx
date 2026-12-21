import type { ReactNode } from "react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";

type AuthLayoutProps = {
    children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="grid min-h-screen w-full grid-cols-1 bg-bg lg:grid-cols-2">
            <aside className="hidden p-4 lg:flex xl:p-5">
                <AuthBrandPanel />
            </aside>

            <section className="flex flex-col px-6 py-6 sm:px-10">
                <header className="flex items-center justify-between">
                    <a href="/" aria-label="Go to home">
                        <BrandLogo />
                    </a>
                    <ThemeToggleButton />
                </header>

                <main className="flex flex-1 items-center justify-center py-12">
                    {children}
                </main>
            </section>
        </div>
    );
}
