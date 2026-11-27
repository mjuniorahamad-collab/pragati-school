import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer } from "./components";
import { ContactDock } from "./ContactTools";
import Home from "./Home";
import {
  OurSchool,
  Learning,
  Admissions,
  Contact,
  Privacy,
  NotFound,
} from "./Pages";
import Gallery from "./Gallery";
import { Updates, Article } from "./Updates";
import "./instrument-serif-fonts.css";
import "./dm-sans-fonts.css";
import "./styles.css";
import "./readability.css";
import "./refinements.css";

function NavigationEffects() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = setTimeout(
        () =>
          document
            .getElementById(id)
            ?.scrollIntoView({ behavior: "instant", block: "start" }),
        50,
      );
      return () => clearTimeout(timer);
    }
    if (changed) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <NavigationEffects />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-school" element={<OurSchool />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/updates/:slug" element={<Article />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ContactDock />
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
