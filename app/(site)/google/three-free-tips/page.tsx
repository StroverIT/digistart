import type { Metadata } from "next";
import ClientsLogosSection from "@/components/google/ClientsLogosSection";
import { ThreeFreeTipsCtaSection } from "@/components/google/three-free-tips-cta-section";
import { ThreeFreeTipsHeroSection } from "@/components/google/three-free-tips-hero-section";

export const metadata: Metadata = {
  title: "3 безплатни съвета за Google",
  description:
    "Гледай краткото видео и вземи 3 безплатни съвета, които можеш да приложиш още днес, за да се класираш по-високо в Google.",
};

export default function ThreeFreeTipsPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-white via-background to-primary/30">
      <main className="w-full pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-12">
          <ThreeFreeTipsHeroSection />
        </div>

        <div className="mt-10 md:mt-14">
          <ClientsLogosSection />
        </div>

        <div className="mx-auto mt-10 w-full max-w-[1200px] px-4 sm:px-6 md:px-12 md:mt-14">
          <ThreeFreeTipsCtaSection variant="analysis" />
        </div>
      </main>
    </div>
  );
}
