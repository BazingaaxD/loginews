import { GoogleGenAI, Type } from "@google/genai";
import { NewsCategory, NewsArticle } from "../types";

// Helper to check if API key is set
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const generateDailyBriefing = async (): Promise<string> => {
  const ai = getClient();
  if (!ai) return "LogiNews AI: Please connect your API key to generate a real-time daily briefing tailored to global logistics trends.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a professional, concise daily executive briefing (max 150 words) for a logistics news website. Cover 3 key hypothetical but realistic trends: Fuel price volatility, a major port congestion event, and a new AI supply chain technology breakthrough.",
      config: {
        systemInstruction: "You are a senior editor for a top-tier logistics newspaper. Tone: Professional, Urgent, Insightful.",
      }
    });
    return response.text || "Briefing unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate briefing at this time.";
  }
};

export const askLogisticsAssistant = async (query: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Please connect your API Key to use the AI Assistant.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "You are an expert logistics consultant. Answer questions about supply chain, transport (Air, Marine, Rail), and freight technologies. Keep answers concise (under 100 words) and professional.",
      }
    });
    return response.text || "No response generated.";
  } catch (error) {
    return "Service temporarily unavailable.";
  }
};

export const generateMarketInsight = async (category: NewsCategory): Promise<NewsArticle> => {
  const ai = getClient();
  
  // Fallback if no key
  if (!ai) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      title: `Analysis: ${category} Markets Show Resilience`,
      summary: "Market analysts report steady growth despite global headwinds. Detailed breakdown available for subscribers.",
      category: category,
      author: "AI Analyst",
      timestamp: new Date().toLocaleTimeString(),
      imageUrl: "https://picsum.photos/800/600?grayscale",
      isFlash: true
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a breaking news headline and short summary about ${category} logistics.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            author: { type: Type.STRING },
          },
          required: ["title", "summary", "author"]
        }
      }
    });
    
    const data = JSON.parse(response.text || "{}");
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      title: data.title || `${category} Update`,
      summary: data.summary || "No summary available.",
      category: category,
      author: data.author || "LogiNews AI",
      timestamp: "Just Now",
      imageUrl: `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 100)}`,
      isFlash: true
    };

  } catch (e) {
    console.error(e);
    return {
      id: "err",
      title: "System Update",
      summary: "Real-time generation unavailable.",
      category: category,
      author: "System",
      timestamp: "Now",
      imageUrl: "https://picsum.photos/800/600",
      isFlash: true
    };
  }
};
