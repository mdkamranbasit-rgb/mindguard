import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserCategory, AnalysisResult } from "../types";

// Initialize the client
// NOTE: In a real app, ensure proper error handling if API_KEY is missing.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 indicating mental distress risk. 0 is healthy, 100 is critical/high risk.",
    },
    sentimentSummary: {
      type: Type.STRING,
      description: "A concise summary of the user's emotional state (1-2 sentences).",
    },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3 actionable, short recommendations specific to their category and state.",
    },
  },
  required: ["riskScore", "sentimentSummary", "recommendations"],
};

export const analyzeEntry = async (
  text: string,
  mood: number,
  category: UserCategory
): Promise<AnalysisResult> => {
  try {
    const modelId = "gemini-2.5-flash";
    
    const prompt = `
      Act as an expert mental health AI analyst.
      User Category: ${category}
      Self-Reported Mood (1-10, 10 is best): ${mood}
      Journal Entry: "${text}"

      Analyze the text and mood for signs of stress, anxiety, burnout, or emotional distress specific to their life category (e.g., for farmers look for crop anxiety, for students look for exam stress).
      
      Provide a Mental Risk Score (0-100).
      0-30: Low Risk / Healthy
      31-60: Moderate Risk / Stressed
      61-100: High Risk / Distress
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");

    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback for demo if API fails
    return {
      riskScore: 50,
      sentimentSummary: "Unable to analyze at the moment. Please try again.",
      recommendations: ["Take a deep breath", "Drink water", "Rest briefly"],
    };
  }
};

export const getChatResponse = async (
  history: { role: 'user' | 'model'; text: string }[],
  currentMessage: string,
  category: UserCategory
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `You are a compassionate, empathetic mental health companion for a user who is a ${category}. 
        Keep responses concise, supportive, and warm. Do not diagnose. If they seem in danger, gently suggest professional help.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result = await chat.sendMessage({ message: currentMessage });
    return result.text || "I'm here for you.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting right now, but I'm listening.";
  }
};
