import { CtaBanner } from "@/components/marketing/CtaBanner";
import { FaqSection } from "@/components/marketing/FaqSection";
import { FeaturesSection } from "@/components/marketing/FeaturesSection";
import { HeroSection } from "@/components/marketing/HeroSection";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingNavbar } from "@/components/marketing/MarketingNavbar";
import { VersionHistorySection } from "@/components/marketing/VersionHistorySection";

export function HomePage() {
    return (
        <div className="min-h-screen bg-bg text-ink">
            <MarketingNavbar />
            <main>
                <HeroSection />
                <FeaturesSection />
                <VersionHistorySection />
                <FaqSection />
                <CtaBanner />
            </main>
            <MarketingFooter />
        </div>
    );
}
