import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";

// Styles
import "./styles/global.css";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Router
import AppRouter from "./routes/router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <AppRouter />
      <Footer />
    </BrowserRouter>
  </StrictMode>,
);
