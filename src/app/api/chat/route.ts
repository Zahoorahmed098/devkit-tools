import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastUserMessage = messages[messages.length - 1]?.content || 'Hello';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        content: 'API Key missing. Please check your Vercel Environment Variables.'
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are DevKit Assistant, a helpful developer tool assistant.\nUser: ${lastUserMessage}` }] }]
        })
      }
    );

    const data = await response.json();

    if (response.status === 429) {
      return NextResponse.json({
        content: 'DevKit Assistant is currently experiencing high traffic. Please wait 15 seconds and try again!'
      });
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
    return NextResponse.json({ content: reply });
  } catch (err) {
    return NextResponse.json({ content: 'Temporary network error. Please try again.' });
  }
}
