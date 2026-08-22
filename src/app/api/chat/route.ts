import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastUserMessage = messages[messages.length - 1]?.content || 'Hello';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured in Vercel environment variables.' },
        { status: 500 }
      );
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are DevKit Assistant, a helpful AI helper for developers. Keep answers concise.\nUser: ${lastUserMessage}`,
                },
              ],
            },
          ],
        }),
      }
    );

    if (res.status === 429) {
      return NextResponse.json({
        reply: 'DevKit AI is receiving high traffic right now. Please wait 15–20 seconds and try again!',
      });
    }

    const data = await res.json();
    const assistantReply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

    return NextResponse.json({ reply: assistantReply });
  } catch (err: any) {
    return NextResponse.json({
      reply: 'DevKit Assistant encountered a temporary network issue. Please try again in a moment.',
    });
  }
}
