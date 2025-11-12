import { ReactElement } from "react";

import { HomePage } from "@pages/home";

type TRoute = {
  path: string;
  element: ReactElement;
};

export const routes: TRoute[] = [
  {
    path: "/",
    element: <HomePage />,
  },
];
