const FOOTER_LINKS = [
    { label: "Features", href: "#features" },
    { label: "FAQ", href: "#faq" },
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
] as const;

export function MarketingFooter() {
    return (
        <footer className="border-t border-border px-6 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-6">
                    <a href="/" className="text-sm font-bold text-ink">
                        Cloud-Paper
                    </a>
                    <nav
                        className="flex flex-wrap items-center justify-center gap-5"
                        aria-label="Footer"
                    >
                        {FOOTER_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <p className="text-xs text-ink-faint">
                    &copy; {new Date().getFullYear()} Cloud-Paper
                </p>
            </div>
        </footer>
    );
}
