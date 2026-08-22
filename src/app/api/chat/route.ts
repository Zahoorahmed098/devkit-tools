import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'ERR: GEMINI_API_KEY environment variable is missing on Vercel.' },
        { status: 400 }
      );
    }

    // Filter and sanitize payload formatting
    const formattedContents = messages
      .filter((m: { content: string }) => m.content && m.content.trim().length > 0)
      .map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

    if (formattedContents.length === 0) {
      return NextResponse.json({ error: 'ERR: Payload is empty.' }, { status: 400 });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: formattedContents }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: `API Error ${response.status}: ${data.error?.message || JSON.stringify(data)}` },
        { status: response.status }
      );
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return NextResponse.json({ error: 'ERR: No content generated from API response.' }, { status: 500 });
    }

    return NextResponse.json({ reply });
  } catch (error: any) {
    return NextResponse.json(
      { error: `Server Exception: ${error.message || 'Unknown network error'}` },
      { status: 500 }
    );
  }
}
