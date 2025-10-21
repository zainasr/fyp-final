import { NextRequest, NextResponse } from 'next/server';
import { defaultTheme } from '../../../config/defaultTheme';
import { theme2Config } from '../../../components/theme2/config/theme2Config';

const OPENAI_ENDPOINT = 'https://api.openai.com/v1/chat/completions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { storeName, description, primaryColor, secondaryColor, themeVersion = 1 } = body || {};

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'Missing OPENAI_API_KEY' }, { status: 500 });
    }

    if (!storeName || !description) {
      return NextResponse.json({ error: 'storeName and description are required' }, { status: 400 });
    }

    // Select the base theme configuration based on themeVersion
    const baseTheme = themeVersion === 2 ? theme2Config : defaultTheme;
    const themeName = themeVersion === 2 ? 'Theme 2 (Luxury)' : 'Theme 1 (Classic)';

    const userPreferences = {
      storeName,
      description,
      colors: { primaryColor, secondaryColor },
      themeVersion,
    };

    const prompt = `You are a theme generator for a Next.js e-commerce template.\n` +
      `Input: store name, description, and color preferences.\n` +
      `Selected theme: ${themeName}\n` +
      `Task: Return ONLY a valid JSON object conforming to the following TypeScript shape (no backticks, no prose):\n` +
      `ThemeConfig = ${JSON.stringify(baseTheme, null, 2)}\n` +
      `Modify copy and brand in content to reflect the store name and description.\n` +
      `Use provided color preferences where sensible for navbar, button, accents.\n` +
      `Ensure the object is strictly JSON.\n` +
      `User input: ${JSON.stringify(userPreferences)}`;

    const openaiPayload = {
      model: "gpt-4",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    };

    const res = await fetch(OPENAI_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify(openaiPayload)
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[generate-theme] OpenAI API Error:', res.status, res.statusText);
      console.error('[generate-theme] Error details:', errText);
      return NextResponse.json({ error: 'OpenAI request failed', details: errText }, { status: 502 });
    }

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content ?? '';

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
    console.error('[generate-theme] Unexpected error:', error);
    return NextResponse.json({ error: 'Unexpected error', details: error?.message }, { status: 500 });
  }
}


