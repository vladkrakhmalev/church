import { lazy, ReactElement, Suspense } from "react";

import { HomePage } from "@pages/home";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";

const EventsPage = lazy(() =>
  import("@pages/events").then(({ EventsPage: Page }) => ({ default: Page }))
);

type TRoute = {
  path: string;
  element: ReactElement;
};

export const routes: TRoute[] = [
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
  {
    path: "/events/*",
    element: (
      <Suspense fallback={null}>
        <EventsPage />
      </Suspense>
    ),
  },
];
