import { Suspense } from "react";
import TuguJogja3D from "./TuguJogja3D";

export default function IntroScreen({ onEnter }) {
  return (
    <div className="intro-screen">
      {/* Corner ornaments */}
      <div className="intro-corner intro-corner-tl" />
      <div className="intro-corner intro-corner-tr" />
      <div className="intro-corner intro-corner-bl" />
      <div className="intro-corner intro-corner-br" />

      {/* Side parang accents */}
      <div className="intro-parang intro-parang-left" />
      <div className="intro-parang intro-parang-right" />

      {/* Center glow behind Tugu */}
      <div className="intro-glow" />

      {/* 3D Tugu — Full and centered */}
      <div className="intro-tugu">
        <Suspense
          fallback={
            <div className="intro-loading">
              <div className="intro-spinner" />
              <span>Memuat Tugu Yogyakarta...</span>
            </div>
          }
        >
          <TuguJogja3D />
        </Suspense>
      </div>

      {/* Text & CTA */}
      <div className="intro-content">
        <div className="intro-aksara">ꦗꦮꦥꦿꦺꦩꦶꦪꦸꦩ꧀</div>
        <h1 className="intro-title">
          <span className="text-gradient">Jawa Premium</span>
        </h1>
        <div className="intro-divider">
          <span className="intro-divider-line" />
          <span className="intro-divider-icon">☸</span>
          <span className="intro-divider-line" />
        </div>
        <p className="intro-tagline">Ayo Pelajari Budaya Jogja</p>
        <button className="intro-btn" onClick={onEnter}>
          <span className="intro-btn-icon">☸</span>
          Mulai Menjelajah
        </button>
      </div>

      {/* Bottom ornamental line */}
      <div className="intro-bottom-line" />
    </div>
  );
}
