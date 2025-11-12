import { BrowserRouter } from "react-router-dom";

import { Header } from "@widgets/header";
import { Footer } from "@widgets/footer";
import { Router } from "./router/Router";

import "@shared/styles/globals.css";

export const App = (): JSX.Element => (
  <BrowserRouter>
    <Header />
    <Router />
    <Footer />
  </BrowserRouter>
);
