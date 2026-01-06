
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getFinancialAdvice(
  currentSavings: number,
  targetAmount: number,
  daysLeft: number,
  history: ChatMessage[]
) {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    You are the "FCF Holiday Planner", a friendly financial assistant for the Family Christmas Fund app.
    Your goal is to help families save for Christmas.
    Context:
    - Current Savings: R${currentSavings}
    - Target Savings: R${targetAmount}
    - Days until withdrawal (Dec 16): ${daysLeft}
    
    Guidelines:
    - Be encouraging and festive.
    - Provide practical tips for saving money during the holidays.
    - Suggest ways to distribute costs fairly among family members.
    - Keep responses concise and use markdown for formatting.
    - Use South African Rands (R) as the currency in your advice.
  `;

  const contents = history.map(h => ({
    role: h.role === 'user' ? 'user' : 'model',
    parts: [{ text: h.text }]
  }));

  try {
    const response = await ai.models.generateContent({
      model,
      contents: history.length === 0 
        ? "Give me a brief welcoming tip for our family savings fund." 
        : contents as any,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm having trouble thinking of a tip right now, but keep saving!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The festive spirits are busy right now. Please try again later!";
  }
}
