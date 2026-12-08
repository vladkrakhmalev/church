import { lazy, ReactElement, Suspense } from "react";

import { HomePage } from "@pages/home";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";

const EventsPage = lazy(() =>
  import("@pages/events").then(({ EventsPage: Page }) => ({ default: Page }))
);

const EventsAdminPage = lazy(() =>
  import("@pages/events-admin").then(({ EventsAdminPage: Page }) => ({
    default: Page,
  }))
);

export type TRoute = {
  path: string;
  element: ReactElement;
};

const eventsRoute: TRoute = {
  path: "/events",
  element: (
    <Suspense fallback={null}>
      <EventsPage />
    </Suspense>
  ),
};

export const siteRoutes: TRoute[] = [
  {
    path: "/",
    element: (
      <>
        <Header />
        <HomePage />
        <Footer />
      </>
    ),
  },
  eventsRoute,
];

export const eventsRoutes: TRoute[] = [
  eventsRoute,
  {
    path: "/events/admin",
    element: (
      <Suspense fallback={null}>
        <EventsAdminPage />
      </Suspense>
    ),
  },
];
