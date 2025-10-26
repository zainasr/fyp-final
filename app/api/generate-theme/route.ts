import { NextRequest, NextResponse } from 'next/server';
import { defaultTheme } from '../../../config/defaultTheme';
import { theme2Config } from '../../../components/theme2/config/theme2Config';
import { theme4Config } from '../../../components/theme4/config/theme4Config';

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
    let baseTheme;
    let themeName;
    
    if (themeVersion === 2) {
      baseTheme = theme2Config;
      themeName = 'Theme 2 (Luxury)';
    } else if (themeVersion === 4) {
      baseTheme = theme4Config;
      themeName = 'Theme 4 (Premium)';
    } else {
      baseTheme = defaultTheme;
      themeName = 'Theme 1 (Classic)';
    }

    const userPreferences = {
      storeName,
      description,
      colors: { primaryColor, secondaryColor },
      themeVersion,
    };

    let prompt;
    
    if (themeVersion === 4) {
      // For Theme4, only send content and colors to AI (not the full theme structure)
      console.log('[generate-theme] Theme 4 detected - using AI for content generation');
      
      const theme4Base = baseTheme as any; // Cast to access Theme4 properties
      const contentToCustomize = {
        content: theme4Base.content,
        colors: theme4Base.visuals.colors
      };
      
      prompt = `You are a creative copywriter for an e-commerce store.\n\n` +
        `CRITICAL: Return ONLY a valid JSON object. No markdown, no explanations.\n\n` +
        `Store Information:\n` +
        `- Name: "${storeName}"\n` +
        `- Description: "${description}"\n` +
        `- Primary Color: "${primaryColor}"\n` +
        `- Secondary Color: "${secondaryColor}"\n\n` +
        `Task: Customize the following JSON object with creative, engaging content for this store.\n` +
        `Update ALL text fields to be relevant and exciting for ${storeName}.\n` +
        `Update the colors.brand section with the provided colors.\n\n` +
        `JSON to customize:\n${JSON.stringify(contentToCustomize, null, 2)}\n\n` +
        `Rules:\n` +
        `1. Keep the EXACT same structure - don't add or remove fields\n` +
        `2. Make all text content specific to ${storeName} and its description\n` +
        `3. Set colors.brand.primary to "${primaryColor}"\n` +
        `4. Set colors.brand.secondary to "${secondaryColor}"\n` +
        `5. Be creative and engaging with the copy\n` +
        `6. Return ONLY the JSON object, nothing else\n\n` +
        `Response format: Start with { and end with }`;
    } else {
      prompt = `You are a theme generator for a Next.js e-commerce template.\n` +
        `Input: store name, description, and color preferences.\n` +
        `Selected theme: ${themeName}\n` +
        `Task: Return ONLY a valid JSON object conforming to the following TypeScript shape (no backticks, no prose):\n` +
        `ThemeConfig = ${JSON.stringify(baseTheme, null, 2)}\n` +
        `Modify copy and brand in content to reflect the store name and description.\n` +
        `Use provided color preferences where sensible for navbar, button, accents.\n` +
        `Ensure the object is strictly JSON.\n` +
        `User input: ${JSON.stringify(userPreferences)}`;
    }
    
    console.log('[generate-theme] Prompt length:', prompt.length, 'characters');
    console.log('[generate-theme] Estimated tokens:', Math.ceil(prompt.length / 4));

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

    console.log('[generate-theme] ===== AI RESPONSE START =====');
    console.log('[generate-theme] Response length:', text.length, 'characters');
    console.log('[generate-theme] First 500 chars:', text.substring(0, 500));
    console.log('[generate-theme] Last 500 chars:', text.substring(Math.max(0, text.length - 500)));
    
    if (!text || text.trim().length === 0) {
      console.error('[generate-theme] ❌ Empty response from AI model');
      return NextResponse.json({ 
        error: 'Empty response from AI model', 
        details: 'The AI did not return any content'
      }, { status: 500 });
    }

    // Helper to extract first valid JSON object from arbitrary text
    const extractFirstJsonObject = (input: string): string | null => {
      console.log('[generate-theme] 🔍 Starting JSON extraction...');
      
      // Remove markdown code fences if present
      let cleaned = input.trim();
      console.log('[generate-theme] Step 1: Removing markdown code fences...');
      
      const beforeClean = cleaned.length;
      cleaned = cleaned.replace(/^```json\n?|```$/gim, '');
      cleaned = cleaned.replace(/^```\n?|```$/gim, '');
      
      if (beforeClean !== cleaned.length) {
        console.log('[generate-theme] ✓ Removed markdown fences, new length:', cleaned.length);
      }

      // Quick attempt - try parsing the whole thing
      console.log('[generate-theme] Step 2: Attempting direct parse...');
      try {
        JSON.parse(cleaned);
        console.log('[generate-theme] ✅ Direct parse successful!');
        return cleaned;
      } catch (directError) {
        console.log('[generate-theme] ❌ Direct parse failed:', (directError as Error).message);
      }

      // Find first balanced {...}
      console.log('[generate-theme] Step 3: Searching for balanced JSON object...');
      let depth = 0;
      let start = -1;
      let attempts = 0;
      
      for (let i = 0; i < cleaned.length; i++) {
        const ch = cleaned[i];
        if (ch === '{') {
          if (depth === 0) {
            start = i;
            console.log('[generate-theme] Found potential JSON start at position:', i);
          }
          depth++;
        } else if (ch === '}') {
          depth--;
          if (depth === 0 && start !== -1) {
            attempts++;
            const candidate = cleaned.slice(start, i + 1);
            console.log(`[generate-theme] Attempt ${attempts}: Testing candidate from ${start} to ${i} (${candidate.length} chars)`);
            
            try {
              JSON.parse(candidate);
              console.log('[generate-theme] ✅ Valid JSON found!');
              return candidate;
            } catch (parseError) {
              console.log(`[generate-theme] ❌ Attempt ${attempts} failed:`, (parseError as Error).message.substring(0, 100));
            }
          }
        }
      }
      
      console.log('[generate-theme] ❌ No valid JSON object found after', attempts, 'attempts');
      return null;
    };

    const jsonCandidate = extractFirstJsonObject(text);
    
    if (!jsonCandidate) {
      console.error('[generate-theme] ===== EXTRACTION FAILED =====');
      console.error('[generate-theme] Could not extract valid JSON from response');
      console.error('[generate-theme] Full response:', text);
      console.error('[generate-theme] ================================');
      
      return NextResponse.json({ 
        error: 'Invalid JSON from model', 
        details: 'Could not extract valid JSON from AI response',
        raw: text.substring(0, 1000) + (text.length > 1000 ? '... (truncated)' : ''),
        hint: 'The AI may have returned explanatory text instead of pure JSON. Try again or check API logs.'
      }, { status: 500 });
    }

    console.log('[generate-theme] 🎯 Extracted JSON candidate, size:', jsonCandidate.length, 'characters');

    let parsed;
    try {
      parsed = JSON.parse(jsonCandidate);
      console.log('[generate-theme] ✅ Successfully parsed JSON');
      console.log('[generate-theme] Theme structure keys:', Object.keys(parsed).join(', '));
      console.log('[generate-theme] ===== SUCCESS =====');
    } catch (e) {
      console.error('[generate-theme] ===== PARSE ERROR =====');
      console.error('[generate-theme] JSON.parse failed after extraction');
      console.error('[generate-theme] Error:', (e as Error).message);
      console.error('[generate-theme] Problematic JSON (first 1000 chars):', jsonCandidate.substring(0, 1000));
      console.error('[generate-theme] ================================');
      
      return NextResponse.json({ 
        error: 'Invalid JSON from model', 
        details: (e as Error).message,
        raw: jsonCandidate.substring(0, 1000) + (jsonCandidate.length > 1000 ? '... (truncated)' : '')
      }, { status: 500 });
    }

    // For Theme4, merge AI-customized content back into full theme
    if (themeVersion === 4) {
      console.log('[generate-theme] 🔄 Merging AI-customized content into Theme4...');
      
      // Check if AI returned the expected structure (content + colors)
      if (parsed.content && parsed.colors) {
        console.log('[generate-theme] ✓ AI returned content and colors');
        
        // Create full theme by merging AI content into base theme
        const fullTheme: any = JSON.parse(JSON.stringify(baseTheme)); // Deep clone
        
        // Merge AI-generated content
        fullTheme.content = parsed.content;
        fullTheme.visuals.colors = parsed.colors;
        
        // Also update navbar and button colors based on AI's brand colors
        if (parsed.colors.brand) {
          if (fullTheme.navbar) {
            fullTheme.navbar.logo.color = parsed.colors.brand.primary;
          }
          if (fullTheme.components?.button?.variants?.primary) {
            fullTheme.components.button.variants.primary.background = 
              `linear-gradient(135deg, ${parsed.colors.brand.primary} 0%, ${parsed.colors.brand.secondary} 100%)`;
          }
        }
        
        console.log('[generate-theme] ✅ Theme4 merge complete');
        return NextResponse.json({ theme: fullTheme }, { status: 200 });
      } else {
        // AI didn't return expected structure, use fallback
        console.warn('[generate-theme] ⚠️  AI response missing content or colors structure');
        console.warn('[generate-theme] AI returned keys:', Object.keys(parsed).join(', '));
        console.warn('[generate-theme] Using fallback with basic customizations');
        
        const fallbackTheme = JSON.parse(JSON.stringify(baseTheme));
        
        // Apply basic customizations
        if (fallbackTheme.content?.home) {
          fallbackTheme.content.home.heroTitle = `Welcome to ${storeName}`;
          fallbackTheme.content.home.heroDescription = description || 'Curated collections for the modern lifestyle';
          fallbackTheme.content.home.brandStoryTitle = `The ${storeName} Difference`;
        }
        if (fallbackTheme.content?.about) {
          fallbackTheme.content.about.heroTitle = `About ${storeName}`;
          fallbackTheme.content.about.storyTitle = `The ${storeName} Story`;
        }
        if (fallbackTheme.visuals?.colors?.brand) {
          fallbackTheme.visuals.colors.brand.primary = primaryColor || '#7C3AED';
          fallbackTheme.visuals.colors.brand.secondary = secondaryColor || '#5B21B6';
        }
        
        return NextResponse.json({ 
          theme: fallbackTheme,
          warning: 'Used fallback theme - AI returned unexpected structure'
        }, { status: 200 });
      }
    }

    // For Theme 1 and Theme 2, return AI response as-is
    return NextResponse.json({ theme: parsed }, { status: 200 });
  } catch (error: any) {
    console.error('[generate-theme] ===== UNEXPECTED ERROR =====');
    console.error('[generate-theme] Error type:', error?.name);
    console.error('[generate-theme] Error message:', error?.message);
    console.error('[generate-theme] Stack:', error?.stack);
    console.error('[generate-theme] ================================');
    return NextResponse.json({ error: 'Unexpected error', details: error?.message }, { status: 500 });
  }
}


