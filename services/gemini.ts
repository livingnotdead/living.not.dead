
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateMockQuestions(chapterName: string, subject: string): Promise<Question[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 5 high-yield, frequently repeated NEET level MCQs for the chapter "${chapterName}" in ${subject}. 
      Include accurate technical explanations. Focus on high-weightage concepts.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of 4 options"
              },
              correctAnswerIndex: { type: Type.INTEGER, description: "0-3 index" },
              explanation: { type: Type.STRING }
            },
            required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
          }
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error generating questions:", error);
    return [];
  }
}

export async function getAISuggestions(weakTopics: string[]): Promise<string> {
  if (weakTopics.length === 0) return "You're doing great! Keep practicing.";
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `I am preparing for NEET. These are my weak topics: ${weakTopics.join(", ")}. 
      Provide 3-4 highly effective revision tips or concepts I should focus on for these specifically. Keep it concise.`,
    });
    return response.text;
  } catch (error) {
    return "Keep focusing on your NCERT fundamentals.";
  }
}
