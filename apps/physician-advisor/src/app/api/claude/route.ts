// Next.js App Router API route for Claude API
// Place in src/app/api/claude/route.ts
import { NextRequest, NextResponse } from 'next/server';

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text } = body;

    if (!text) {
      return NextResponse.json({ error: 'Missing text input' }, { status: 400 });
    }

    if (!CLAUDE_API_KEY) {
      console.error('Claude API key not configured');
      return NextResponse.json({ error: 'Claude API key not configured' }, { status: 500 });
    }

    console.log('Calling Claude API with text length:', text.length);

    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'x-api-key': CLAUDE_API_KEY,
        'content-type': 'application/json',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20240620',
        max_tokens: 1024,
        messages: [
          { role: 'user', content: text }
        ],
      }),
    });

    console.log('Claude API response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Claude API error:', errorText);
      return NextResponse.json({ 
        error: 'Claude API error', 
        status: response.status,
        details: errorText 
      }, { status: 500 });
    }

    const data = await response.json();
    console.log('Claude API response:', data);

    // Extract the actual text content from Claude's response
    const letterContent = data.content?.[0]?.text || data.content || 'No content received';
    
    return NextResponse.json({ letter: letterContent });

  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json({ 
      error: 'Internal server error', 
      details: error instanceof Error ? error.message : String(error) 
    }, { status: 500 });
  }
}
