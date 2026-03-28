import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import budayaData from "../data/budayaData";

export default function BudayaSection() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="budaya">
      <div className="section-header">
        <div className="section-label">✦ Eksplorasi ✦</div>
        <h2 className="section-title">
          Warisan Budaya <span className="text-gradient">Yogyakarta</span>
        </h2>
        <p className="section-desc">
          Enam pilar kebudayaan yang menjadikan Yogyakarta sebagai pusat
          peradaban Jawa yang tetap relevan di era kontemporer.
        </p>
      </div>

      <div className="budaya-grid">
        {budayaData.map((item, i) => (
          <Link
            to={`/budaya/${item.id}`}
            key={item.id}
            className="budaya-card animate-on-scroll"
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <span className="budaya-card-emoji">{item.emoji}</span>
            <h3 className="budaya-card-title">{item.title}</h3>
            <div className="budaya-card-subtitle">{item.subtitle}</div>
            <p className="budaya-card-desc">{item.ringkasan}</p>
            <span className="budaya-card-cta">
              Selengkapnya →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
