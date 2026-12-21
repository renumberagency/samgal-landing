import Hero from "@/components/Hero";
import WhySamgal from "@/components/WhySamgal";
import StylesGallery from "@/components/StylesGallery";
import Projects from "@/components/Projects";
import HowItWorks from "@/components/HowItWorks";
import FinalCTA from "@/components/FinalCTA";
import { SaleSection } from "@/components/SaleDays";

export default function HomePage() {
  return (
    <main className="relative">
      <Hero sale />
      <SaleSection />
      <WhySamgal />
      <StylesGallery />
      <Projects />
      <HowItWorks />
      <FinalCTA sale />
    </main>
  );
}
