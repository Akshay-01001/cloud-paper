import { BrandLogo } from "@/components/brand/BrandLogo";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
    { label: "Features", href: "#features" },
    { label: "Version history", href: "#version-history" },
    { label: "FAQ", href: "#faq" },
] as const;

export function MarketingNavbar() {
    return (
        <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-bg/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
                <div className="flex items-center gap-8">
                    <a href="/" aria-label="Cloud-Paper home">
                        <BrandLogo />
                    </a>

                    <nav
                        className="hidden items-center gap-6 md:flex"
                        aria-label="Primary"
                    >
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3">
                    <ThemeToggleButton />
                    <Button variant="ghost" size="sm" asChild>
                        <a href="/sign-in">Log in</a>
                    </Button>
                    <Button size="sm" asChild>
                        <a href="/sign-up">Get started</a>
                    </Button>
                </div>
            </div>
        </header>
    );
}
