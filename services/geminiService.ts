import { GoogleGenAI } from "@google/genai";

// Fix: Refactored to align with Gemini API guidelines by assuming process.env.API_KEY is always available.
// This removes unnecessary checks, simplifies the code, and fixes a bug where a missing API key
// would display an error message as content instead of triggering an error state in the UI.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudyQuestions = async (topic: string): Promise<string> => {
  try {
    const prompt = `You are an expert tutor for IGCSE and A-Level Physics and Math. Generate 3 challenging study questions about the following topic: "${topic}". The questions should be suitable for a high school student. Present them as a numbered list. Do not provide the answers.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
};
