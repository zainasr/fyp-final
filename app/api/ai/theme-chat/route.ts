import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { message, currentTheme, storeName, selectedPage } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Create a comprehensive prompt for theme editing
    const systemPrompt = `You are an expert web designer and theme customization assistant. You help users modify website themes based on their requests.

Current Context:
- Store Name: ${storeName}
- Current Page: ${selectedPage}
- Current Theme Configuration: ${JSON.stringify(currentTheme, null, 2)}

Your task is to:
1. Understand the user's request for theme modifications
2. Provide specific, actionable suggestions
3. Return a JSON response with theme updates and explanations

Response Format:
{
  "message": "Your helpful explanation of the changes",
  "themeUpdates": {
    // Only include the specific theme properties that need to be updated
    // Use the same structure as the current theme
    // Example: "colors": { "primary": "#ff6b6b" }
  },
  "suggestions": [
    "Additional suggestion 1",
    "Additional suggestion 2"
  ]
}

Guidelines:
- Only suggest realistic and implementable changes
- Maintain good design principles (contrast, readability, accessibility)
- Explain why you're making specific color or design choices
- If the request is unclear, ask for clarification
- Keep responses concise but helpful

User Request: ${message}`;

    // Generate response
    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse the JSON response
    let aiResponse;
    try {
      // Extract JSON from the response if it's wrapped in markdown
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text;
      aiResponse = JSON.parse(jsonText);
    } catch (parseError) {
      // If JSON parsing fails, create a structured response
      aiResponse = {
        message: text,
        themeUpdates: {},
        suggestions: ["Try asking for more specific changes like 'make the primary color blue' or 'change the font to a modern sans-serif'"]
      };
    }

    return NextResponse.json({
      success: true,
      response: aiResponse
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process AI request',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}