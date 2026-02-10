
import { GoogleGenAI } from "@google/genai";
import { Resolution, AspectRatio } from "../types";

export const generateWallpaper = async (
  prompt: string,
  config: { resolution: Resolution; aspectRatio: AspectRatio },
  referenceImage?: string // base64
): Promise<{ url: string; base64: string }> => {
  // Always create a new instance to ensure we use the latest selected API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const contents: any = {
    parts: [
      { text: prompt }
    ]
  };

  if (referenceImage) {
    // Reference image needs to be without the data:image/png;base64, prefix
    const cleanBase64 = referenceImage.replace(/^data:image\/(png|jpeg|webp);base64,/, '');
    contents.parts.push({
      inlineData: {
        data: cleanBase64,
        mimeType: 'image/png'
      }
    });
    // Adjust prompt for remix context if not already implied
    if (!prompt.toLowerCase().includes('similar to') && !prompt.toLowerCase().includes('remix')) {
      contents.parts[0].text = `Remix this image with the following vibe: ${prompt}. Keep the general composition and artistic style but create a fresh variation.`;
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: contents,
      config: {
        imageConfig: {
          aspectRatio: config.aspectRatio,
          imageSize: config.resolution
        }
      },
    });

    let base64Result = "";
    
    // Iterate through parts to find the image part
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Result = part.inlineData.data;
          break;
        }
      }
    }

    if (!base64Result) {
      throw new Error("No image data returned from model");
    }

    return {
      url: `data:image/png;base64,${base64Result}`,
      base64: base64Result
    };
  } catch (error: any) {
    if (error?.message?.includes("Requested entity was not found")) {
      throw new Error("API_KEY_EXPIRED");
    }
    throw error;
  }
};
