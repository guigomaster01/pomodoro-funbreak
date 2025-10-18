import { GoogleGenAI, Type } from "@google/genai";
import type { GameScenario } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const gameScenarioSchema = {
    type: Type.OBJECT,
    properties: {
        description: {
            type: Type.STRING,
            description: "A short, engaging description of an obstacle or situation a dashing squirrel encounters.",
        },
        optionA: {
            type: Type.STRING,
            description: "The first action the player can take.",
        },
        optionB: {
            type: Type.STRING,
            description: "The second action the player can take.",
        },
        correctOption: {
            type: Type.STRING,
            enum: ['A', 'B'],
            description: "The option that allows the squirrel to continue. Must be 'A' or 'B'.",
        },
        successMessage: {
            type: Type.STRING,
            description: "The message to show when the player chooses the correct option.",
        },
        failureMessage: {
            type: Type.STRING,
            description: "The message to show when the player chooses the incorrect option, ending the game.",
        },
    },
    required: ["description", "optionA", "optionB", "correctOption", "successMessage", "failureMessage"],
};

export const generateGameScenario = async (): Promise<GameScenario | null> => {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Generate a single scenario for a funny, light-hearted, text-based endless runner game. The hero is a plucky squirrel dashing through a forest. Provide a description of an obstacle, two action options (A and B), which option is the 'correct' one to continue, a success message for the correct option, and a failure message for the incorrect one. The tone should be whimsical and safe-for-work.",
        config: {
            responseMimeType: "application/json",
            responseSchema: gameScenarioSchema,
        },
    });

    const jsonText = response.text.trim();
    const gameData = JSON.parse(jsonText);

    if (gameData.description && gameData.optionA && gameData.optionB && gameData.correctOption) {
        return gameData as GameScenario;
    }
    console.error("Parsed data does not match GameScenario interface:", gameData);
    return null;

  } catch (error) {
    console.error("Error generating game scenario:", error);
    return null;
  }
};
