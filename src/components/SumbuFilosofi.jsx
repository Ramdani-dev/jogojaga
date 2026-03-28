import { useEffect, useRef } from "react";
import { filosofiData } from "../data/budayaData";

const sumbuPoints = [
  {
    title: "Laut Selatan (Samudra Hindia)",
    desc: "Simbol kekuatan spiritual feminin — tempat bersemayamnya Kanjeng Ratu Kidul menurut legenda Jawa. Merepresentasikan unsur air dan ketenangan.",
  },
  {
    title: "Panggung Krapyak",
    desc: "Gerbang selatan Sumbu Filosofi. Melambangkan rahim ibu — awal mula kehidupan manusia (Sangkan). Bentuk segi empat dikelilingi hutan berburu.",
  },
  {
    title: "Keraton Yogyakarta",
    desc: "Pusat sumbu — replika kosmos yang merepresentasikan kehidupan manusia di dunia. Semakin ke tengah, semakin sakral.",
  },
  {
    title: "Tugu Pal Putih",
    desc: "Gerbang utara — simbol Manunggaling Kawula Gusti. Awalnya berbentuk Golong Gilig, melambangkan persatuan rakyat dan pemimpin.",
  },
  {
    title: "Gunung Merapi",
    desc: "Simbol kekuatan vulkanik maskulin — penjaga spiritual di utara. Sultan bermeditasi menghadap Merapi untuk mendapatkan kejernihan batin.",
  },
];

export default function SumbuFilosofi() {
  const sectionRef = useRef(null);
  const pointsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -30px 0px" }
    );

    pointsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Sumbu Filosofi Timeline */}
      <section className="section sumbu-section" id="sumbu" ref={sectionRef}>
        <div className="section-header">
          <div className="section-label">✦ Poros Imajiner ✦</div>
          <h2 className="section-title">
            Sumbu <span className="text-gradient">Filosofi</span>
          </h2>
          <p className="section-desc">
            Garis sakral dari Laut Selatan hingga Gunung Merapi —
            merepresentasikan perjalanan spiritual manusia dari Sangkan
            (asal) menuju Paran (tujuan).
          </p>
        </div>

        <div className="sumbu-container">
          <div className="sumbu-timeline">
            {sumbuPoints.map((point, i) => (
              <div
                key={i}
                className="sumbu-point animate-on-scroll"
                ref={(el) => (pointsRef.current[i] = el)}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="sumbu-point-content">
                  <h4>{point.title}</h4>
                  <p>{point.desc}</p>
                </div>
                <div className="sumbu-point-dot" />
                <div className="sumbu-point-spacer" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filosofi Section */}
      <section className="section filosofi-section" id="filosofi">
        <div className="section-header">
          <div className="section-label">✦ Filosofi Hidup ✦</div>
          <h2 className="section-title">
            <span className="text-gradient">{filosofiData.title}</span>
          </h2>
          <p className="section-desc">{filosofiData.description}</p>
        </div>

        <div className="filosofi-grid">
          {filosofiData.points.map((point, i) => (
            <div key={i} className="filosofi-card">
              <span className="filosofi-card-icon">{point.icon}</span>
              <h4>{point.title}</h4>
              <p>{point.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
