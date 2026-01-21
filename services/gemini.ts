
import { GoogleGenAI } from "@google/genai";
import { TripRequest, TripPlan } from "../types";

const getUserLocation = (): Promise<{ latitude: number; longitude: number } | null> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      () => resolve(null),
      { timeout: 5000 }
    );
  });
};

const extractJson = (text: string): any => {
  if (!text || text.trim().length === 0) throw new Error("Empty response from architect.");
  const cleanText = text.trim();
  try { return JSON.parse(cleanText); } catch (e) {}
  const firstBrace = cleanText.indexOf('{');
  const lastBrace = cleanText.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    try { return JSON.parse(cleanText.substring(firstBrace, lastBrace + 1)); } catch (e) {}
  }
  throw new Error("Failed to decode the production brief.");
};

export const generateTripPlan = async (request: TripRequest, previousPlan?: TripPlan, userFeedback?: string): Promise<TripPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const userLoc = await getUserLocation();
  
  const prompt = `
    Acts as 'Travel Planner AI': Lead Production Architect for high-end cinematic travel.
    
    ${userFeedback ? `REFINE instruction: "${userFeedback}"` : `Task: Build a total production timeline.`}
    
    LOGISTICS PROFILE:
    - Route: ${request.origin} -> ${request.destination}
    - Transport: ${request.modeOfTransport} (Adjust travel times: Bike is 20% faster in traffic, Self-Drive needs parking).
    - Schedule: Start ${request.startDateTime} | End ${request.endDateTime}
    - Vibe: ${request.travelStyle}

    MANDATORY TIMELINE STRUCTURE:
    For each day, the "timeline" must be a sequence of events including:
    1. Sightseeing locations from chosen categories: ${request.categories.join(', ')}.
    2. Intelligent Meal Breaks: 
       - Breakfast (approx 8:30 AM)
       - Lunch (approx 1:30 PM)
       - High Tea (approx 5:30 PM)
       - Dinner (approx 8:30 PM)
       *Important: Suggest actual restaurants/cafes near the previous location.*

    HOTEL SELECTION RULE:
    For each day, provide EXACTLY three hotel options representing different tiers:
    - 1x 'Budget' (Value for money, basic amenities)
    - 1x 'Moderate' (Comfortable, mid-range, good amenities)
    - 1x 'Luxury' (Premium experience, top-tier service)

    STRICT JSON SCHEMA:
    {
      "destination": "string",
      "origin": "string",
      "startDate": "YYYY-MM-DD",
      "startTime": "HH:MM",
      "modeOfTransport": "${request.modeOfTransport}",
      "itinerary": [{
        "day": number,
        "date": "string",
        "theme": "string",
        "hotels": [{
          "name": "string", 
          "level": "Budget" | "Moderate" | "Luxury", 
          "priceRange": "string", 
          "rating": "string", 
          "parkingAvailable": boolean, 
          "notes": "Brief USP of the hotel"
        }],
        "timeline": [{
          "id": "string",
          "name": "string",
          "category": "LocationCategory enum",
          "startTime": "HH:MM",
          "endTime": "HH:MM",
          "estimatedDuration": "string",
          "travelTimeToNext": "string",
          "storyAngle": "brief production note",
          "imageSearchQuery": "descriptive query for photos",
          "shots": [{"description": "string", "type": "drone/wide/etc"}],
          "shortsIdeas": ["string"],
          "droneLegalStatus": "string"
        }]
      }],
      "seo": { "trendingKeywords": ["string"], "suggestedTitles": ["string"] },
      "preProduction": { "gear": ["string"], "permits": ["string"] },
      "brandCaptions": [{"language": "English/Hinglish", "text": "string"}]
    }

    ${previousPlan ? "PREVIOUS_STATE: " + JSON.stringify(previousPlan) : ""}
    Return ONLY valid JSON. No markdown.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }, { googleMaps: {} }],
      toolConfig: userLoc ? { retrievalConfig: { latLng: { latitude: userLoc.latitude, longitude: userLoc.longitude } } } : undefined,
      temperature: 0.1
    }
  });

  const parsed = extractJson(response.text);
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const searchLinks = chunks.filter((c: any) => c.web || c.maps).map((chunk: any) => ({
    title: chunk.web?.title || chunk.maps?.title || 'Location Insight',
    uri: chunk.web?.uri || chunk.maps?.uri || '#'
  }));

  return { ...parsed, searchGroundingLinks: Array.from(new Map(searchLinks.map((l: any) => [l.uri, l])).values()) };
};
