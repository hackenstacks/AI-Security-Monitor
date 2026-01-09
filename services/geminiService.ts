
import { GoogleGenAI } from "@google/genai";
import type { Face } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

/**
 * Analyzes a single frame from a video using Gemini.
 * @param base64Image A base64 encoded string of the image frame (without prefix).
 * @param knownFaces Array of known faces with base64 image data.
 * @param modelName The Gemini model to use.
 * @returns A string description of the image.
 */
export async function analyzeFrame(
    base64Image: string, 
    knownFaces: Face[] = [],
    modelName: string = 'gemini-3-flash-preview'
): Promise<string> {
  if (!API_KEY) {
    return Promise.reject(new Error("Gemini API key is not configured."));
  }

  try {
    const parts: any[] = [];

    // Add known faces to the context
    if (knownFaces.length > 0) {
        parts.push({ text: "Here are the faces of known individuals to look for:" });
        for (const face of knownFaces) {
            // Ensure we strip the prefix if it exists in the storage
            const faceData = face.imageUrl.includes(',') ? face.imageUrl.split(',')[1] : face.imageUrl;
            parts.push({
                inlineData: {
                    mimeType: 'image/jpeg',
                    data: faceData
                }
            });
            parts.push({ text: `This is ${face.name}.` });
        }
    }

    // Add the target frame
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image,
      },
    });

    // Construct the prompt
    let prompt = "Analyze this security footage frame. Describe what is happening, identify any significant objects, and note any unusual activity. Be concise and prioritize security-relevant observations.";
    if (knownFaces.length > 0) {
        prompt += " IMPORTANT: Identify if any of the known individuals provided above are present in the frame.";
    }
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts: parts },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API request failed: ${error.message}`);
    }
    throw new Error("An unknown error occurred while contacting the Gemini API.");
  }
}
