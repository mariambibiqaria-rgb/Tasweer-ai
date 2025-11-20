import { GoogleGenAI } from "@google/genai";
import { GeneratedImage } from "../types";

// Initialize the client - API_KEY is injected via environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates an image using the Imagen 3 model via Gemini API.
 */
export const generateImage = async (
  prompt: string,
  aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9"
): Promise<GeneratedImage> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/png', // Asking for PNG for high quality
        aspectRatio: aspectRatio,
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("No image generated");
    }

    const imageBytes = response.generatedImages[0].image.imageBytes;
    const base64Url = `data:image/png;base64,${imageBytes}`;

    return {
      id: Date.now().toString(),
      url: base64Url,
      prompt,
      aspectRatio,
      createdAt: Date.now(),
    };
  } catch (error: any) {
    console.error("Image generation error:", error);
    throw new Error(error.message || "Failed to generate image");
  }
};

/**
 * Enhances a simple prompt using Gemini Flash to make it more descriptive for Imagen.
 */
export const enhancePrompt = async (simplePrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following image prompt to be more descriptive, artistic, and detailed for an AI image generator. Keep it under 100 words. Return ONLY the enhanced prompt text.
      
      Original prompt: "${simplePrompt}"`,
    });
    
    return response.text?.trim() || simplePrompt;
  } catch (error) {
    console.warn("Failed to enhance prompt, using original", error);
    return simplePrompt;
  }
};
