
import { GoogleGenAI } from "@google/genai";

export const getPoeticSummary = async (content: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return "無法使用 AI 助手，請確認 API 金鑰。";

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `請將以下文章內容轉化為一段簡短、富有詩意且文青風格的總結（約 50 字內）：\n\n${content}`,
      config: {
        systemInstruction: "你是一位充滿靈氣、文字細膩的文學導讀員，說話語氣溫柔優雅。",
        temperature: 0.8,
      },
    });

    return response.text || "AI 暫時失去了靈感...";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "在文字的海洋中迷失了方向，請稍後再試。";
  }
};
