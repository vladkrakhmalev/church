import { Routes, Route } from "react-router-dom";

import type { TRoute } from "./routes";

export const Router = ({ routes }: { routes: TRoute[] }): JSX.Element => (
  <Routes>
    {routes.map((route) => (
      <Route key={route.path} path={route.path} element={route.element} />
    ))}
  </Routes>
);
