
import { GoogleGenAI, Type } from "@google/genai";
import { Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartRecommendations = async (mood: string, diet: string): Promise<Recommendation[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 3 food dishes for someone feeling "${mood}" with a diet preference of "${diet}". Provide estimated calories for each.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              dishName: { type: Type.STRING },
              reason: { type: Type.STRING },
              estimatedCalories: { type: Type.NUMBER }
            },
            required: ["dishName", "reason", "estimatedCalories"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Recommendation Error:", error);
    return [];
  }
};

export const getNutritionInsights = async (dishName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Give a very brief (2 sentences) nutritional overview of ${dishName}. Focus on key macros or benefits.`,
      config: {
        systemInstruction: "You are a professional nutritionist assistant."
      }
    });
    return response.text || "No insights available.";
  } catch (error) {
    console.error("Gemini Nutrition Error:", error);
    return "Error fetching insights.";
  }
};
