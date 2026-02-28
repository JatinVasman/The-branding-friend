import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WorkGlimpseSection from "@/components/sections/WorkGlimpseSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import HowWeWorkSection from "@/components/sections/HowWeWorkSection";
import ResultsSection from "@/components/sections/ResultsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorkGlimpseSection />
      <WhyChooseUsSection />
      <HowWeWorkSection />
      <ResultsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
