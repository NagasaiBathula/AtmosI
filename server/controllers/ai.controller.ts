import { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { envConfig } from '../config/env.config';
import { ApiResponse } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { AiConversation } from '../models/aiConversation.model';

export const handleAiCopilotQuery = asyncHandler(async (req: Request, res: Response) => {
  const {
    role = 'citizen',
    location = 'Hyderabad',
    aqi = 165,
    promptType = 'summary',
    userQuery = '',
    sessionId,
  } = req.body;

  const apiKey = envConfig.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return ApiResponse.success(
      res,
      getFallbackAiResponse(role, location, aqi, promptType, userQuery),
      'Gemini AI response generated (fallback mode)'
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemPrompt = `You are AtmosIQ AI, an urban atmospheric intelligence engine.
Context: City: ${location}, Current AQI: ${aqi}, User Role: ${role}.
Provide precise, practical, and highly formatted advice. Avoid marketing fluff or unnecessary filler.`;

  let prompt = ``;
  if (promptType === 'citizen_health') {
    prompt = `Given AQI ${aqi} in ${location}, state 3 concrete health protection measures for citizens (masks, indoor air filtration, exercise limits).`;
  } else if (promptType === 'gov_decision') {
    prompt = `Given high AQI ${aqi} in ${location}, suggest 3 immediate government policy interventions with projected AQI reduction percentage and execution timeframe.`;
  } else if (promptType === 'custom_chat') {
    prompt = `User query: "${userQuery}". Provide expert atmospheric analysis and recommended actions as AtmosIQ AI decision support copilot.`;
  } else {
    prompt = `Provide a 2-sentence executive summary of current air quality and short-term atmospheric trend for ${location}.`;
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: systemPrompt,
      temperature: 0.3,
    },
  });

  const aiText = response.text || 'Analysis complete.';

  // Save conversation log if sessionId provided
  if (sessionId) {
    try {
      await AiConversation.findOneAndUpdate(
        { sessionId },
        {
          sessionId,
          roleContext: role,
          cityContext: location,
          $push: {
            messages: [
              { sender: 'user', text: userQuery || prompt, timestamp: new Date() },
              { sender: 'model', text: aiText, timestamp: new Date() },
            ],
          },
        },
        { upsert: true }
      );
    } catch {
      // Non-blocking log save
    }
  }

  return ApiResponse.success(res, { text: aiText }, 'Gemini AI analysis generated successfully');
});

function getFallbackAiResponse(role: string, location: string, aqi: number, promptType: string, userQuery: string) {
  if (promptType === 'citizen_health') {
    return {
      text:
        `Health Advisory for ${location} (AQI ${aqi}):\n\n` +
        `• Outdoor Exposure: Wear an N95 respirator if stepping outdoors during early morning inversions.\n` +
        `• Physical Activity: Avoid high-intensity outdoor running or exertion; opt for ventilated indoor exercises.\n` +
        `• Indoor Protection: Seal window leaks and operate air purifiers with HEPA filtration.`,
    };
  } else if (promptType === 'gov_decision') {
    return {
      text:
        `Recommended Interventions for ${location} (AQI ${aqi}):\n\n` +
        `1. Anti-Smog Gun & Water Spraying: Deploy high-capacity water misting trucks along major transit corridors (-15% PM2.5 in 4 hrs).\n` +
        `2. Traffic Rerouting: Divert heavy commercial diesel trucks around city bypass roads.\n` +
        `3. Dust Control Mandate: Pause uncontained construction earthwork within active hotspot sectors.`,
    };
  } else if (promptType === 'custom_chat') {
    return {
      text:
        `AtmosIQ AI Analysis for "${userQuery || 'Air Quality Status'}":\n\n` +
        `Atmospheric monitoring in ${location} indicates AQI ${aqi} with PM2.5 as primary pollutant. Low surface wind speeds (5 km/h) are limiting pollutant dispersion. Conditions are projected to stabilize by late afternoon.`,
    };
  } else {
    return {
      text: `Air quality in ${location} is currently Moderate to Poor (AQI ${aqi}). Stagnant surface atmospheric conditions are retaining particulate matter near ground level.`,
    };
  }
}
