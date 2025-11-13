import { ContactSection } from "@/components/sections/ContactSection";
import { CreationsSection } from "@/components/sections/CreationsSection";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { GardenSection } from "@/components/sections/GardenSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutSection } from "@/components/sections/AboutSection";

export function HomeView() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CreationsSection />
      <GardenSection />
      <TestimonialsSection />
      <EditorialSection />
      <ContactSection />
    </>
  );
}


