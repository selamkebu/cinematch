import { GoogleGenAI } from "@google/genai";

export async function askForJson(contents, schema) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const models = new Set([
    process.env.GEMINI_MODEL || "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash-lite",
  ]);

  let lastError;
  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
          httpOptions: { timeout: 30000 },
        },
      });
      return JSON.parse(response.text);
    } catch (error) {
      console.warn(`${model} failed:`, error.message);
      lastError = error;
    }
  }
  throw lastError;
}
