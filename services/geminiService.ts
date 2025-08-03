
import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, GroundingSource } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const analysisService = async (date: string): Promise<{ results: AnalysisResult[]; sources: GroundingSource[] }> => {
  const prompt = `
    Utilizando la búsqueda de Google, encuentra artículos del periódico Prensa Libre de Guatemala (del sitio web site:prensalibre.com) para la fecha: ${date}.
    Analiza el contenido de los artículos encontrados en diferentes secciones ('Nacional', 'Deportes', 'Cultura', etc.).
    Identifica todos los errores comunes y representativos del español (ortográficos, gramaticales o de estilo) que encuentres en distintas secciones.

    Para cada error, genera un objeto JSON que incluya:
    - originalArticleTitle: El título real del artículo.
    - publicationDate: La fecha proporcionada (${date}).
    - articleSection: La sección del periódico a la que pertenece el artículo.
    - errorType: Una descripción breve y clara del error (ej. 'Dequeísmo', 'Gerundio de posterioridad').
    - errorSentence: La frase exacta del artículo que contiene el error.
    - correctedSentence: La misma frase, pero corregida.
    - briefExplanation: Una explicación muy breve y concisa (1-2 frases) de la regla gramatical.
    - sourceUrl: La URL completa del artículo original donde se encontró el error.

    Devuelve SOLAMENTE un string de un array JSON válido que contenga los objetos de los errores encontrados. No incluyas explicaciones adicionales, texto introductorio ni la palabra "json" al principio o al final de tu respuesta.
  `;

  const systemInstruction = "Eres un experto lingüista y corrector de estilo. Tu tarea es realizar un análisis real del periódico Prensa Libre usando la búsqueda de Google para encontrar artículos en una fecha específica. Debes identificar errores, explicar las correcciones de forma concisa e incluir la URL de la fuente para cada error encontrado. Tu respuesta debe ser exclusivamente un string JSON válido.";

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            tools: [{googleSearch: {}}],
        }
    });

    const rawText = response.text;

    if (!rawText || rawText.trim() === '') {
        throw new Error("No se encontraron artículos para la fecha seleccionada o la respuesta de la IA estaba vacía. Por favor, intenta con otra fecha.");
    }

    let jsonText = rawText;

    // Clean the response to extract only the JSON part.
    // The model can sometimes wrap the JSON in markdown fences (```json ... ```) or add extra text.
    const jsonMatch = rawText.match(/```(json)?\s*(\[[\s\S]*?\])\s*```/);
    if (jsonMatch && jsonMatch[2]) {
        jsonText = jsonMatch[2];
    } else {
        // Fallback for cases where JSON is not in a markdown block but might be embedded.
        const startIndex = rawText.indexOf('[');
        const endIndex = rawText.lastIndexOf(']');
        if (startIndex > -1 && endIndex > -1) {
            jsonText = rawText.substring(startIndex, endIndex + 1);
        }
    }
    
    let results: AnalysisResult[] = [];
    
    // Robust JSON parsing
    try {
        results = JSON.parse(jsonText);
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonText);
        console.error("Original raw response from API was:", rawText);
        throw new Error("La respuesta de la API no tuvo un formato JSON válido.");
    }
    
    if (!Array.isArray(results)) {
        throw new Error("La respuesta de la API no es un array válido.");
    }

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: GroundingSource[] = groundingChunks
      .map((chunk: any) => ({ 
        uri: chunk.web?.uri || '', 
        title: chunk.web?.title || '' 
      }))
      .filter((source: GroundingSource) => source.uri && source.title);

    // Create a unique set of sources based on URI
    const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());

    return { results, sources: uniqueSources };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        // Re-throw specific errors to be caught by the UI
        throw error;
    }
    throw new Error("No se pudo obtener una respuesta válida del servicio de análisis.");
  }
};
