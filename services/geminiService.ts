
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { ImageStyle } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const parseMenu = async (menuText: string): Promise<{ name: string; description: string }[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Parse the following restaurant menu text and extract a list of dishes with their names and descriptions. If a description is not available, create a short, appealing one. Menu: ${menuText}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: "The name of the dish.",
              },
              description: {
                type: Type.STRING,
                description: "A brief description of the dish.",
              },
            },
            required: ["name", "description"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const dishes = JSON.parse(jsonText);
    return dishes;
  } catch (error) {
    console.error("Error parsing menu:", error);
    throw new Error("Failed to parse menu. Please check the format and try again.");
  }
};

const getStylePrompt = (dishName: string, style: ImageStyle): string => {
  const corePrompt = `ultra-realistic, professional food photography of "${dishName}", high-end restaurant quality, delicious, appetizing, 8k`;
  switch (style) {
    case ImageStyle.RUSTIC_DARK:
      return `${corePrompt}, rustic dark moody lighting, cinematic, dramatic shadows, on a dark wooden table background with artisanal bread crumbs scattered around.`;
    case ImageStyle.BRIGHT_MODERN:
      return `${corePrompt}, bright modern aesthetic, clean white background, minimalist composition, vibrant natural colors, soft daylight.`;
    case ImageStyle.SOCIAL_MEDIA:
      return `${corePrompt}, top-down flat lay photo, Instagram-style, vibrant and colorful, on a stylish marble surface with a fancy fork next to it.`;
    default:
      return corePrompt;
  }
};


export const generateImage = async (dishName: string, style: ImageStyle): Promise<string> => {
  const prompt = getStylePrompt(dishName, style);
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '4:3',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No image was generated.");
    }
  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error(`Failed to generate image for ${dishName}.`);
  }
};

export const editImage = async (base64Image: string, prompt: string): Promise<string> => {
    try {
        const mimeType = base64Image.split(';')[0].split(':')[1];
        const imageData = base64Image.split(',')[1];

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: imageData,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
            }
        }
        throw new Error("No edited image was returned.");
    } catch (error) {
        console.error("Error editing image:", error);
        throw new Error("Failed to edit the image.");
    }
};
