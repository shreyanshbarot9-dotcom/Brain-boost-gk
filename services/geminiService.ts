import { GoogleGenAI, Type, Schema } from "@google/genai";
import { QuizData, ClassLevel } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not set in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

const quizSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    classLevel: { type: Type.INTEGER, description: "The class level (8, 9, or 10)" },
    motivationalMessage: { type: Type.STRING, description: "A short, encouraging message for the student." },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          questionText: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "Option identifier: a, b, c, or d" },
                text: { type: Type.STRING, description: "The text of the option" }
              },
              required: ["id", "text"]
            }
          },
          correctOptionId: { type: Type.STRING, description: "The id of the correct option (a, b, c, or d)" },
          explanation: { type: Type.STRING, description: "A simple 1-2 line explanation of the answer." }
        },
        required: ["id", "questionText", "options", "correctOptionId", "explanation"]
      }
    }
  },
  required: ["classLevel", "motivationalMessage", "questions"]
};

export const generateQuiz = async (classLevel: ClassLevel): Promise<QuizData> => {
  const model = "gemini-3-flash-preview";
  
  const difficultyGuide = {
    8: "Simple, basic awareness questions. Focus on fun facts and general observation.",
    9: "Moderate reasoning and factual questions. A mix of science, geography, and logical thinking.",
    10: "Slightly advanced, analytical GK questions. Inventions, current events context, and applied science."
  };

  const prompt = `
    Generate a unique, engaging General Knowledge quiz for a student in Class ${classLevel}.
    Difficulty Level: ${difficultyGuide[classLevel]}
    
    Rules:
    1. Create strictly 10 multiple-choice questions.
    2. Each question must have 4 options (ids: 'a', 'b', 'c', 'd').
    3. Avoid syllabus-based academic questions (no pure math equations or textbook definitions).
    4. Topics: World knowledge, India & culture, Science in daily life, Technology, Environment, Logic, Global facts.
    5. Tone: Friendly, curious, modern.
    6. NO EMOJIS in the question text.
    7. Ensure the response is valid JSON matching the schema provided.
    8. Randomize topics to ensure freshness.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
        temperature: 1, // Higher temperature for more variety/uniqueness
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response from Gemini.");
    }
    
    const quizData = JSON.parse(text) as QuizData;
    return quizData;

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw error;
  }
};
