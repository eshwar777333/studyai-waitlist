import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { CountdownSection } from "@/components/countdown-section";
import { WaitlistForm } from "@/components/waitlist-form";
import { SocialProofSection } from "@/components/social-proof-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 scroll-smooth-enhanced">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CountdownSection />
        <WaitlistForm />
        <SocialProofSection />
      </main>
      <Footer />
    </div>
  );
}
