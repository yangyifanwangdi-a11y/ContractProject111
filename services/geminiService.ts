import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // In a real app, this comes from env
const ai = new GoogleGenAI({ apiKey });

export const analyzeContract = async (fileContent: string, contractType?: string) => {
  if (!apiKey) {
    console.warn("No API Key found. Returning mock data.");
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
      summary: "This contract appears to be a standard Non-Disclosure Agreement.",
      risks: [
        "The duration of confidentiality is indefinite, which may be unenforceable.",
        "The definition of 'Confidential Information' is overly broad."
      ],
      score: 85
    };
  }

  try {
    const model = 'gemini-2.5-flash-latest';
    const prompt = `
      Analyze the following contract text. 
      Contract Type Context: ${contractType || 'General'}
      
      Please provide:
      1. A plain-English summary.
      2. A list of potential red flags or risks.
      3. Suggestions for negotiation.
      
      Contract Text:
      ${fileContent.substring(0, 30000)} 
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error analyzing contract:", error);
    throw error;
  }
};
