
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, TunedVersion, TuningStyle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeWriting = async (text: string): Promise<AnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an expert literary critic and linguist. Analyze this text with the following constraints:
    1. CRITICAL: If the text is NOT literary, personal, or an essay (e.g., technical manual, code, pure academic paper), set 'isLiterary' to false and explain why.
    2. LANGUAGE: Detect the input language. Return ALL labels, titles, and content in the JSON in that SAME language.
    3. DIMENSIONS: Provide localized group labels and metric labels for the 4 linguistic layers (Lexical, Syntactic, Affective, Narrative). Metrics must be 0-100.
    4. WORD CLOUD: Extract 15-20 evocative thematic keywords with weights (1-10).
    5. UI LABELS: Provide translated versions for the main section headers.

    Input Text: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isLiterary: { type: Type.BOOLEAN },
          contentTypeReasoning: { type: Type.STRING },
          language: { type: Type.STRING },
          sentiment: {
            type: Type.OBJECT,
            properties: { score: { type: Type.NUMBER }, label: { type: Type.STRING }, intensity: { type: Type.NUMBER } },
            required: ["score", "label", "intensity"]
          },
          structure: {
            type: Type.OBJECT,
            properties: {
              nodes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    type: { type: Type.STRING }
                  },
                  required: ["title", "description", "type"]
                }
              }
            },
            required: ["nodes"]
          },
          keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
          literaryPersona: {
            type: Type.OBJECT,
            properties: {
              author: { type: Type.STRING },
              reasoning: { type: Type.STRING },
              similarities: {
                type: Type.OBJECT,
                properties: { style: { type: Type.STRING }, countryOrigin: { type: Type.STRING }, logic: { type: Type.STRING }, spirit: { type: Type.STRING } },
                required: ["style", "countryOrigin", "logic", "spirit"]
              }
            },
            required: ["author", "reasoning", "similarities"]
          },
          wordCloud: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { text: { type: Type.STRING }, weight: { type: Type.NUMBER } },
              required: ["text", "weight"]
            }
          },
          dimensions: {
            type: Type.OBJECT,
            properties: {
              lexical: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  metrics: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER } }, required: ["label", "value"] } }
                },
                required: ["label", "metrics"]
              },
              syntactic: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  metrics: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER } }, required: ["label", "value"] } }
                },
                required: ["label", "metrics"]
              },
              affective: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  metrics: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER } }, required: ["label", "value"] } }
                },
                required: ["label", "metrics"]
              },
              narrative: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  metrics: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER } }, required: ["label", "value"] } }
                },
                required: ["label", "metrics"]
              }
            },
            required: ["lexical", "syntactic", "affective", "narrative"]
          },
          uiLabels: {
            type: Type.OBJECT,
            properties: {
              lexicalAtmosphere: { type: Type.STRING },
              deepDimensions: { type: Type.STRING },
              structuralMap: { type: Type.STRING },
              coreEssence: { type: Type.STRING },
              sentimentSpectrum: { type: Type.STRING },
              echoOfStyle: { type: Type.STRING }
            },
            required: ["lexicalAtmosphere", "deepDimensions", "structuralMap", "coreEssence", "sentimentSpectrum", "echoOfStyle"]
          }
        },
        required: ["isLiterary", "language", "sentiment", "structure", "keyPoints", "literaryPersona", "wordCloud", "dimensions", "uiLabels"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as AnalysisResult;
};

export const tuneStyle = async (text: string, style: TuningStyle): Promise<TunedVersion> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Detect language. Rewrite to '${style}' style. Same language output. \n\nText: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: { text: { type: Type.STRING }, explanation: { type: Type.STRING } },
        required: ["text", "explanation"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as TunedVersion;
};
