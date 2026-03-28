import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    if (location.pathname !== "/") return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <Link to="/" className="navbar-logo">
        <div className="navbar-logo-icon">☸</div>
        <span className="navbar-logo-text">Jawa Premium</span>
      </Link>

      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="/" onClick={() => scrollToSection("budaya")}>
            Budaya
          </Link>
        </li>
        <li>
          <Link to="/" onClick={() => scrollToSection("filosofi")}>
            Filosofi
          </Link>
        </li>
        <li>
          <Link to="/" onClick={() => scrollToSection("sumbu")}>
            Sumbu Filosofi
          </Link>
        </li>
      </ul>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
