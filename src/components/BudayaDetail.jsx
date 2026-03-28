import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import budayaData from "../data/budayaData";

function renderMarkdown(text) {
  const lines = text.split("\n");
  const elements = [];
  let currentParagraph = [];
  let inTable = false;
  let tableRows = [];
  let inList = false;
  let listItems = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const content = currentParagraph.join(" ").trim();
      if (content) {
        elements.push(
          <p key={elements.length} dangerouslySetInnerHTML={{
            __html: content
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              .replace(/\*(.*?)\*/g, "<em>$1</em>")
          }} />
        );
      }
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={elements.length}>
          {listItems.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{
              __html: item
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                .replace(/\*(.*?)\*/g, "<em>$1</em>")
            }} />
          ))}
        </ul>
      );
      listItems = [];
      inList = false;
    }
  };

  const flushTable = () => {
    if (tableRows.length > 0) {
      const headers = tableRows[0];
      const dataRows = tableRows.slice(2);
      elements.push(
        <table key={elements.length}>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i}>{h.trim()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataRows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} dangerouslySetInnerHTML={{
                    __html: cell.trim()
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                  }} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
      tableRows = [];
      inTable = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("### ")) {
      flushParagraph();
      flushList();
      flushTable();
      elements.push(
        <h3 key={elements.length}>{trimmed.replace("### ", "")}</h3>
      );
      continue;
    }

    if (trimmed.startsWith("| ")) {
      flushParagraph();
      flushList();
      inTable = true;
      const cells = trimmed.split("|").filter((c) => c.trim());
      tableRows.push(cells);
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (trimmed.startsWith("- ")) {
      flushParagraph();
      inList = true;
      listItems.push(trimmed.replace("- ", ""));
      continue;
    } else if (inList) {
      flushList();
    }

    if (trimmed === "") {
      flushParagraph();
      continue;
    }

    currentParagraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  flushTable();

  return elements;
}

export default function BudayaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = budayaData.find((b) => b.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!data) {
    return (
      <div className="detail-page">
        <div className="detail-header">
          <h2>Halaman tidak ditemukan</h2>
          <button className="detail-back" onClick={() => navigate("/")}>
            ← Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-header">
        <button className="detail-back" onClick={() => navigate("/")}>
          ← Kembali ke Beranda
        </button>
        <span className="detail-emoji">{data.emoji}</span>
        <div className="detail-subtitle">{data.subtitle}</div>
        <h1>{data.title}</h1>
      </div>

      <div className="detail-content">
        {renderMarkdown(data.konten)}

        {data.faktaMenarik && data.faktaMenarik.length > 0 && (
          <div className="detail-fakta">
            <h4>✦ Fakta Menarik</h4>
            <ul>
              {data.faktaMenarik.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
