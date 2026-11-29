import { useEffect, useRef } from "react";

import {
  metrikaEnabled,
  trackMetrikaEvent,
} from "@shared/lib/analytics/metrika";

import { ContactSection } from "./sections/ContactSection";
import { FaithSection } from "./sections/FaithSection";
import { HeroSection } from "./sections/HeroSection";
import { ScheduleSection } from "./sections/ScheduleSection";

const sectionNames = {
  "#schedule h2": "Расписание собраний",
  "#faith h2": "Основы нашей веры",
  "#contacts h2": "Контакты",
};

export const HomePage = (): JSX.Element => {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !metrikaEnabled || !window.IntersectionObserver) {
      return undefined;
    }

    const headings = new Map<Element, string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, intersectionRatio }) => {
          const section = headings.get(target);
          if (intersectionRatio < 0.5 || !section) return;

          trackMetrikaEvent({ Раздел: section });
          observer.unobserve(target);
          headings.delete(target);
        });
      },
      { threshold: 0.5 }
    );

    Object.entries(sectionNames).forEach(([selector, section]) => {
      const heading = main.querySelector(selector);
      if (!heading) return;

      headings.set(heading, section);
      observer.observe(heading);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={mainRef}>
      <HeroSection />
      <ScheduleSection />
      <FaithSection />
      {/* <GallerySection /> */}
      <ContactSection />
    </main>
  );
};
