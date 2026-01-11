
import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY']! });
  }

  async askPlanetQuestion(planetName: string, question: string): Promise<string> {
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `You are an expert astronomer guiding a tour of the solar system. 
      The user is asking a question about the planet ${planetName}. 
      Question: "${question}"
      Keep the answer concise (under 80 words), interesting, and educational. Use a friendly, cosmic tone.`;

      const response = await this.ai.models.generateContent({
        model: model,
        contents: prompt
      });

      return response.text || "Communication with the cosmos was interrupted. Try again.";
    } catch (error) {
      console.error('Gemini API Error:', error);
      return "I'm having trouble connecting to the universal knowledge base right now.";
    }
  }
}
