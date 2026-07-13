import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";

import Home from "./pages/Home.jsx";

const App = () => {
  const location = useLocation();

  return (
    <div className="app-container">
      <div className="background-canvas">
        <div className="noise-overlay"></div>
        <div className="glow-blob primary"></div>
        <div className="glow-blob secondary"></div>
        <div className="glow-blob accent"></div>
      </div>

      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
