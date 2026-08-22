import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastUserMessage = messages[messages.length - 1]?.content || 'Hello';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'GEMINI_API_KEY missing' }, { status: 500 });
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are DevKit Assistant, a helpful developer AI. Keep answers clear and concise.\nUser: ${lastUserMessage}` }] }]
        })
      }
    );

    if (res.status === 429) {
      return NextResponse.json({
        role: 'assistant',
        content: 'DevKit Assistant high traffic rate limit reached. Please wait 15 seconds and try again!'
      });
    }

    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

    return NextResponse.json({ role: 'assistant', content: reply });
  } catch (err) {
    return NextResponse.json({
      role: 'assistant',
      content: 'DevKit Assistant encountered a temporary error. Please try again.'
    });
  }
}
