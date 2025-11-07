
import { GoogleGenAI, Type, Modality, Chat } from '@google/genai';
import { AspectRatio } from '../types';

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a movie idea based on a prompt.
 */
export const generateMovieIdea = async (prompt: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: `Generate a movie idea based on the following prompt: "${prompt}". Include a title, logline, and a brief synopsis. Format the output as JSON with keys "title", "logline", and "synopsis".`,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    logline: { type: Type.STRING },
                    synopsis: { type: Type.STRING },
                },
                required: ['title', 'logline', 'synopsis'],
            },
        },
    });
    return response.text;
};

/**
 * Generates an image from a text prompt.
 */
export const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio,
        },
    });

    const base64ImageBytes: string | undefined = response.generatedImages?.[0]?.image.imageBytes;
    if (base64ImageBytes) {
        return base64ImageBytes;
    }
    throw new Error('Image generation failed.');
};

/**
 * FIX: Add animateImage function to generate video from an image and prompt.
 * Animates an image based on a prompt.
 */
export const animateImage = async (
    prompt: string,
    image: { imageBytes: string; mimeType: string },
    aspectRatio: '16:9' | '9:16'
): Promise<string> => {
    const ai = getAI();
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: image,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: aspectRatio,
        },
    });

    while (!operation.done) {
        // Poll every 10 seconds. In a real app, you might want more sophisticated polling logic.
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        if (!response.ok) {
            throw new Error(`Failed to download video: ${response.statusText}`);
        }
        const videoBlob = await response.blob();
        return URL.createObjectURL(videoBlob);
    }

    throw new Error('Video generation failed to produce a download link.');
};


export interface SearchResult {
    text: string;
    sources: any[]; 
}

/**
 * Performs a web search using Google Search grounding.
 */
export const searchWeb = async (query: string): Promise<SearchResult> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: query,
        config: {
            tools: [{ googleSearch: {} }],
        },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
        text: response.text,
        sources: sources,
    };
};

/**
 * Generates speech from text.
 */
export const generateSpeech = async (text: string): Promise<string> => {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
            },
        },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
        return base64Audio;
    }
    throw new Error('Text-to-speech generation failed.');
};

/**
 * Creates a new chat instance.
 */
export const createChat = (): Chat => {
    const ai = getAI();
    return ai.chats.create({
        model: 'gemini-2.5-pro',
        config: {
            systemInstruction: 'You are a helpful and creative AI assistant.',
        },
    });
};
