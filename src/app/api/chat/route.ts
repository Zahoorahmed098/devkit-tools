import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastUserMessage = messages[messages.length - 1]?.content || 'Hello';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        role: 'assistant',
        content: 'DevKit Assistant is currently offline. Please configure your API key.',
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are DevKit Assistant, a concise AI developer assistant.\nUser: ${lastUserMessage}`,
                },
              ],
            },
          ],
        }),
      }
    );

    if (response.status === 429) {
      return NextResponse.json({
        role: 'assistant',
        content: 'DevKit Assistant is receiving high traffic right now. Please wait 15–20 seconds and try again!',
      });
    }

    const data = await response.json();
    const responseText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'DevKit Assistant is updating. Please try again shortly.';

    return NextResponse.json({ role: 'assistant', content: responseText });
  } catch (error) {
    return NextResponse.json({
      role: 'assistant',
      content: 'DevKit Assistant encountered a temporary error. Please retry in a moment.',
    });
  }
}
