import { NextRequest, NextResponse } from 'next/server';
import { defaultTheme } from '../../../config/defaultTheme';

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { storeName, description, primaryColor, secondaryColor } = body || {};

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'Missing OPENAI_API_KEY' }, { status: 500 });
    }

    if (!storeName || !description) {
      return NextResponse.json({ error: 'storeName and description are required' }, { status: 400 });
    }

    const userPreferences = {
      storeName,
      description,
      colors: { primaryColor, secondaryColor },
    };

    const prompt = `You are a theme generator for a Next.js e-commerce template.\n` +
      `Input: store name, description, and color preferences.\n` +
      `Task: Return ONLY a valid JSON object conforming to the following TypeScript shape (no backticks, no prose):\n` +
      `ThemeConfig = ${JSON.stringify(defaultTheme, null, 2)}\n` +
      `Modify copy and brand in content to reflect the store name and description.\n` +
      `Use provided color preferences where sensible for navbar, button, accents.\n` +
      `Ensure the object is strictly JSON.\n` +
      `User input: ${JSON.stringify(userPreferences)}`;

    const geminiPayload = {
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ]
    };

    // Debug logs for visibility in server console
    console.log('[generate-theme] Prompt to Gemini =>');
    console.log(prompt);
    console.log('[generate-theme] Request payload to Gemini =>');
    console.log(JSON.stringify(geminiPayload, null, 2));

    const res = await fetch(`${GEMINI_ENDPOINT}?key=${process.env.OPENAI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(geminiPayload)
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: 'Gemini request failed', details: errText }, { status: 502 });
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

    console.log('[generate-theme] Raw Gemini response text =>');
    console.log(text);

    // Helper to extract first valid JSON object from arbitrary text
    const extractFirstJsonObject = (input: string): string | null => {
      // Remove markdown code fences if present
      let cleaned = input.trim();
      cleaned = cleaned.replace(/^```json\n?|```$/gim, '');
      cleaned = cleaned.replace(/^```\n?|```$/gim, '');

      // Quick attempt
      try {
        JSON.parse(cleaned);
        return cleaned;
      } catch {}

      // Find first balanced {...}
      let depth = 0;
      let start = -1;
      for (let i = 0; i < cleaned.length; i++) {
        const ch = cleaned[i];
        if (ch === '{') {
          if (depth === 0) start = i;
          depth++;
        } else if (ch === '}') {
          depth--;
          if (depth === 0 && start !== -1) {
            const candidate = cleaned.slice(start, i + 1);
            try {
              JSON.parse(candidate);
              return candidate;
            } catch {}
          }
        }
      }
      return null;
    };

    const jsonCandidate = extractFirstJsonObject(text);
    if (!jsonCandidate) {
      console.error('[generate-theme] Failed to extract JSON from model response');
      return NextResponse.json({ error: 'Invalid JSON from model', raw: text }, { status: 500 });
    }

    let parsed;
    try {
      parsed = JSON.parse(jsonCandidate);
    } catch (e) {
      console.error('[generate-theme] JSON.parse failed after extraction', e);
      return NextResponse.json({ error: 'Invalid JSON from model', raw: text }, { status: 500 });
    }

    return NextResponse.json({ theme: parsed }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Unexpected error', details: error?.message }, { status: 500 });
  }
}


