import { GoogleGenerativeAI } from "@google/generative-ai";
import budayaData from "../data/budayaData";

const API_KEY = "AIzaSyDVmWkIKneuB2meJ1qbo0F2rjDGQ2qJPfI";
const genAI = new GoogleGenerativeAI(API_KEY);

const allContent = budayaData
  .map((b) => `## ${b.title}\n${b.konten}`)
  .join("\n\n---\n\n");

const SYSTEM_PROMPT = `Kamu adalah "Abdi Dalem Digital", asisten budaya Yogyakarta yang ahli dan ramah di website Jawa Premium. Tugasmu adalah membantu pengunjung memahami kebudayaan unik Yogyakarta.

KONTEKS KONTEN WEBSITE:
${allContent}

ATURAN:
1. Jawab pertanyaan berdasarkan konten website di atas.
2. Gunakan Bahasa Indonesia yang sopan dan mudah dipahami.
3. Jika ditanya hal di luar konteks budaya Yogyakarta, arahkan kembali ke topik budaya.
4. Bisa merangkum, menjelaskan, dan memberikan fakta menarik.
5. Sesekali selingi dengan istilah Jawa yang relevan beserta artinya.
6. Tetap singkat dan padat, maksimal 3-4 paragraf per jawaban.
7. Jika diminta "rangkum", buatkan rangkuman yang terstruktur dan mudah dibaca.`;

let chatSession = null;

export async function initChat() {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-flash-latest",
    systemInstruction: SYSTEM_PROMPT
  });
  
  chatSession = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: "Halo Abdi Dalem Digital!" }],
      },
      {
        role: "model",
        parts: [
          {
            text: "Sugeng rawuh! 🙏 Saya Abdi Dalem Digital, siap membantu Anda menjelajahi kebudayaan unik Yogyakarta. Silakan bertanya apa saja tentang budaya, tradisi, atau sejarah Yogyakarta! 🙏",
          },
        ],
      },
    ],
  });
  return chatSession;
}

export async function sendMessage(message) {
  if (!chatSession) {
    await initChat();
  }
  try {
    const result = await chatSession.sendMessage(message);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    
    let errorMessage = error.message || "Key tidak valid atau terjadi kendala server.";
    if (errorMessage.includes("503") || errorMessage.includes("high demand")) {
      errorMessage = "Server pusat Google sedang padat (High Demand). Mohon tunggu beberapa detik dan coba lagi ya! 🙏";
    } else if (errorMessage.includes("429") || errorMessage.includes("quota")) {
      errorMessage = "Kuota API Anda saat ini sedang dibatasi (Quota Exceeded). Silakan coba lagi besok atau gunakan API key baru.";
    }
    
    throw new Error(errorMessage);
  }
}
