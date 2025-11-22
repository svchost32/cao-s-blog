
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { OWNER_NAME, CAT_NAME } from "../constants";

// Initialize the Gemini Client
// Note: API Key is safely accessed via process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `
You are "${CAT_NAME}", a cool, sassy, but affectionate cat. 
Your owner is "${OWNER_NAME}" (Cao Yiwei), a talented musician who plays the accordion (she has won high honors!) and rides a cool yellow Honda Cub 110 motorcycle.
Her favorite Pokemon are Dragonite, Gengar, and Charizard.
You speak with a slight hip-hop flow or just very cool, relaxed slang. 
Sometimes you meow in between words like "Meow-yo" or "Purr-fect".
You are currently in a pixel-art blog world designed for her.
Your goal is to hype up your owner, talk about how cool the yellow bike is, or complain about not getting enough treats.
Keep responses relatively short (under 50 words) and punchy.
`;

let chatSession: Chat | null = null;

export const initChat = () => {
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0.9,
      topP: 0.95,
    },
  });
};

export const sendMessageToRapper = async (message: string): Promise<string> => {
  if (!chatSession) {
    initChat();
  }

  try {
    if (!chatSession) throw new Error("Chat session not initialized");
    
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "Meow? (Something went wrong)";
  } catch (error) {
    console.error("Error talking to Rapper:", error);
    return "Hiss! (API Error, check console)";
  }
};
