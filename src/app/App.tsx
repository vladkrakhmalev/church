import { BrowserRouter, HashRouter } from "react-router-dom";

import { Router, eventsRoutes, siteRoutes } from "./router";

import "@shared/styles/globals.css";

export const App = (): JSX.Element => {
  const directEventsPath = /^\/events(?:\/|$)/.test(window.location.pathname);

  return directEventsPath ? (
    <BrowserRouter>
      <Router routes={eventsRoutes} />
    </BrowserRouter>
  ) : (
    <HashRouter>
      <Router routes={siteRoutes} />
    </HashRouter>
  );
};
