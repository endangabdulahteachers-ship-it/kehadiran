import { GoogleGenAI } from "@google/genai";
import { Student } from '../types';

// Initialize the client
// Note: Using process.env.API_KEY as required
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudentReport = async (student: Student): Promise<string> => {
  try {
    const prompt = `
      You are an expert educational consultant specializing in character education based on the Sudanese/Indonesian philosophy of "Panca Waluya" (Cageur, Bageur, Bener, Pinter, Singer).

      Analyze the following student data:
      Name: ${student.name}
      Class: ${student.class}
      Attendance: ${student.attendanceRate}%
      
      Scores (0-100):
      - Cageur (Physical/Spiritual): ${student.scores.find(s => s.type === 'Cageur')?.score}
      - Bageur (Social/Character): ${student.scores.find(s => s.type === 'Bageur')?.score}
      - Bener (Discipline/Integrity): ${student.scores.find(s => s.type === 'Bener')?.score}
      - Pinter (Academic/Ethics): ${student.scores.find(s => s.type === 'Pinter')?.score}
      - Singer (Responsiveness/Skill): ${student.scores.find(s => s.type === 'Singer')?.score}

      Provide a short, encouraging, but constructive report paragraph for the parents (in Indonesian). Highlight strong points and suggest 1 specific actionable improvement for the weakest area. Keep it professional yet warm.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
    });

    return response.text || "Maaf, tidak dapat membuat laporan saat ini.";
  } catch (error) {
    console.error("Error generating report:", error);
    return "Terjadi kesalahan saat menghubungi layanan AI.";
  }
};

export const chatWithGemini = async (message: string, context?: string): Promise<string> => {
  try {
    const systemInstruction = `You are an AI assistant for the 'Panca Waluya' school dashboard. 
    Your goal is to help teachers understand the 5 competencies:
    1. Cageur (Health/Spiritual)
    2. Bageur (Good Character/Social)
    3. Bener (Righteousness/Discipline)
    4. Pinter (Intelligence/Ethics)
    5. Singer (Agility/Responsiveness)
    
    Always answer in Indonesian. Be helpful and concise.
    ${context ? `Context: ${context}` : ''}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: message,
      config: {
        systemInstruction: systemInstruction
      }
    });
    return response.text || "Maaf, saya tidak mengerti.";
  } catch (error) {
     console.error("Error in chat:", error);
     return "Layanan AI sedang tidak tersedia.";
  }
}