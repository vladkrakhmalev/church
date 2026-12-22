import { useEffect, useRef } from "react";

import {
  metrikaEnabled,
  trackMetrikaEvent,
  trackMetrikaGoal,
  type MetrikaGoal,
} from "@shared/lib/analytics/metrika";

import { ContactSection } from "./sections/ContactSection";
import { FaithSection } from "./sections/FaithSection";
import { HeroSection } from "./sections/HeroSection";
import { ScheduleSection } from "./sections/ScheduleSection";

type TrackedSection = { name: string; goal?: MetrikaGoal };

const trackedSections: Record<string, TrackedSection> = {
  "#schedule h2": { name: "Расписание собраний", goal: "view_schedule" },
  "#faith h2": { name: "Основы нашей веры" },
  "#contacts h2": { name: "Контакты", goal: "view_contacts" },
};

export const HomePage = (): JSX.Element => {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !metrikaEnabled || !window.IntersectionObserver) {
      return undefined;
    }

    const headings = new Map<Element, TrackedSection>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, intersectionRatio }) => {
          const section = headings.get(target);
          if (intersectionRatio < 0.5 || !section) return;

          trackMetrikaEvent({ Раздел: section.name });
          if (section.goal) trackMetrikaGoal(section.goal);
          observer.unobserve(target);
          headings.delete(target);
        });
      },
      { threshold: 0.5 }
    );

    Object.entries(trackedSections).forEach(([selector, section]) => {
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
