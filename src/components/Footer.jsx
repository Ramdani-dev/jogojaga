import { keistimewaanData } from "../data/budayaData";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Keistimewaan Banner */}
      <div className="keistimewaan-banner" style={{ marginBottom: "60px" }}>
        <h3 className="text-gradient">{keistimewaanData.title}</h3>
        <p>{keistimewaanData.description}</p>
        <div className="keistimewaan-semboyan">
          ☸ {keistimewaanData.semboyan} — {keistimewaanData.konsep}
        </div>
      </div>

      <div className="footer-ornament">
        <div className="footer-ornament-line" />
        <span>◆ ◇ ◆</span>
        <div className="footer-ornament-line" />
      </div>

      <p className="footer-filosofi">
        &ldquo;Hamemayu Hayuning Bawono&rdquo;
      </p>
      <p className="footer-filosofi-desc">
        Memperindah dunia melalui tindakan nyata yang berlandaskan kasih
        sayang dan kearifan.
      </p>

      <div className="kawung-divider">
        <span>◇ ◆ ◇ ◆ ◇</span>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Jawa Premium — Website Budaya Yogyakarta
        </p>
        <p style={{ marginTop: "4px", fontSize: "0.75rem" }}>
          Dibuat dengan ❤️ untuk melestarikan budaya Nusantara
        </p>
      </div>
    </footer>
  );
}
