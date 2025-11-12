import { Routes, Route } from "react-router-dom";

import { routes } from "./routes";

export const Router = (): JSX.Element => (
  <Routes>
    {routes.map((route) => (
      <Route key={route.path} path={route.path} element={route.element} />
    ))}
  </Routes>
);
