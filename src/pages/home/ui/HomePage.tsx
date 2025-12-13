import { ContactSection } from "./sections/ContactSection";
import { FaithSection } from "./sections/FaithSection";
import { HeroSection } from "./sections/HeroSection";
import { ScheduleSection } from "./sections/ScheduleSection";

export const HomePage = (): JSX.Element => (
  <main>
    <HeroSection />
    <ScheduleSection />
    <FaithSection />
    {/* <GallerySection /> */}
    <ContactSection />
  </main>
);
