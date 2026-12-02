import { BrowserRouter, HashRouter } from "react-router-dom";

import { Router } from "./router/Router";

import "@shared/styles/globals.css";

export const App = (): JSX.Element => {
  const directEventsPath = window.location.pathname.match(
    /^(.*)\/events(?:\/(?:index\.html)?)?$/
  );

  return directEventsPath ? (
    <BrowserRouter basename={directEventsPath[1] || undefined}>
      <Router />
    </BrowserRouter>
  ) : (
    <HashRouter>
      <Router />
    </HashRouter>
  );
};
