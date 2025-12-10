import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Sloka, TopicCategory } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey });

// Schema for structured Sloka output
const slokaSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      sanskrit: { type: Type.STRING, description: "The original Sanskrit text in Devanagari script." },
      transliteration: { type: Type.STRING, description: "English transliteration (IAST)." },
      meaning: { type: Type.STRING, description: "Literal translation of the hymn." },
      scientificContext: { type: Type.STRING, description: "Detailed explanation of the mathematical or scientific concept embedded in the verse." },
      modernRelevance: { type: Type.STRING, description: "How this concept applies to modern science or daily life." },
      source: { type: Type.STRING, description: "The specific Veda, Upanishad, or Shastra citation (e.g., Rig Veda 10.129)." }
    },
    required: ["sanskrit", "transliteration", "meaning", "scientificContext", "modernRelevance", "source"]
  }
};

export const fetchSlokasByTopic = async (topic: TopicCategory): Promise<Sloka[]> => {
  try {
    const prompt = `
      You are an expert scholar in Ancient Indian Knowledge Systems (IKS), Vedas, and Modern Science.
      
      Task: Retrieve 3 distinct, historically significant Vedic hymns, Slokas, or Sutras related specifically to the topic: "${topic}".
      
      Criteria:
      1. The selection must have a clear link to scientific, mathematical, or astronomical principles (not just spiritual).
      2. Provide the original Sanskrit.
      3. Explain the scientific interpretation (e.g., speed of light in Sayana's commentary, Pythagorean triplets in Sulba Sutras, Atomism in Vaisheshika).
      4. Be accurate with citations.
      
      Output JSON format matching the schema provided.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: slokaSchema,
        temperature: 0.3, // Lower temperature for more factual/historical accuracy
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Sloka[];
    }
    return [];
  } catch (error) {
    console.error("Error fetching slokas:", error);
    throw new Error("Failed to retrieve ancient wisdom. Please try again.");
  }
};

export const streamSageResponse = async function* (history: { role: string, parts: { text: string }[] }[], newMessage: string) {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `
          You are "Rishi", a wise AI Vedic scholar. Your goal is to bridge the gap between Ancient Indian Knowledge and Modern Science.
          
          Tone: Wise, calm, objective, educational, and respectful. Use formatting (markdown) to make reading easy.
          
          Knowledge Base Strategy:
          1. When asked about scientific claims in Vedas, provide specific references (Sutras, Hymns).
          2. Distinguish between 'symbolic interpretation' and 'literal scientific fact'.
          3. Discuss the 'How we know' aspect: Mention oral tradition fidelity, manuscript preservation, and astronomical dating.
          4. If asked about controversial topics, present the historical context and the modern scientific consensus balanced with the traditional view.
        `
      },
      history: history
    });

    const result = await chat.sendMessageStream({ message: newMessage });

    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Chat error:", error);
    yield "I am currently meditating on deep silence (Network Error). Please ask again later.";
  }
};
