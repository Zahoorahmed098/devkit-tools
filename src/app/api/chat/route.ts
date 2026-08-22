import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ reply: 'GROQ_API_KEY is missing in Vercel Environment Variables.' });
    }

    const formattedMessages = messages.map((m: any) => ({ role: m.role, content: m.content }));

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: 'You are DevKit Assistant, a helpful AI helper for developers. Keep answers concise.' },
          ...formattedMessages
        ],
        max_tokens: 300
      })
    });

    const data = await res.json();
    const assistantReply = data?.choices?.[0]?.message?.content || 'No response generated.';
    return NextResponse.json({ reply: assistantReply });
  } catch (err: any) {
    return NextResponse.json({ reply: 'DevKit Assistant network error. Please try again.' });
  }
}
