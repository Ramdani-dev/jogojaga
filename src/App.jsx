import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import IntroScreen from "./components/HeroSection";
import Navbar from "./components/Navbar";
import BudayaSection from "./components/BudayaSection";
import SumbuFilosofi from "./components/SumbuFilosofi";
import BudayaDetail from "./components/BudayaDetail";
import GeminiChat from "./components/GeminiChat";
import Footer from "./components/Footer";

function MainContent() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "72px" }}>
        <BudayaSection />
        <SumbuFilosofi />
        <Footer />
      </main>
      <GeminiChat />
    </>
  );
}

function HomePage() {
  const [entered, setEntered] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleEnter = () => {
    setFadeOut(true);
    setTimeout(() => {
      setEntered(true);
    }, 600);
  };

  if (!entered) {
    return (
      <div className={`intro-wrapper ${fadeOut ? "intro-fade-out" : ""}`}>
        <IntroScreen onEnter={handleEnter} />
      </div>
    );
  }

  return (
    <div className="main-wrapper main-fade-in">
      <MainContent />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="batik-bg" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/budaya/:id"
          element={
            <>
              <Navbar />
              <BudayaDetail />
              <GeminiChat />
            </>
          }
        />
      </Routes>
    </Router>
  );
}
