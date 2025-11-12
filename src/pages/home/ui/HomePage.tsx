import { ContactSection } from "./sections/ContactSection";
import { FaithSection } from "./sections/FaithSection";
import { HeroSection } from "./sections/HeroSection";
import { ScheduleSection } from "./sections/ScheduleSection";
import { GallerySection } from "./sections/GallerySection";

export const HomePage = (): JSX.Element => (
  <main>
    <HeroSection />
    <ScheduleSection />
    <FaithSection />
    <GallerySection />
    <ContactSection />
  </main>
);
