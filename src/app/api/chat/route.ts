import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ reply: 'Error: GROQ_API_KEY environment variable is missing in Vercel.' });
    }

    const formattedMessages = messages.map((m: any) => ({
      role: m.role,
      content: m.content,
    }));

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.2-11b-vision-preview',
        messages: [
          { role: 'system', content: 'You are DevKit Assistant, a helpful AI helper for software developers. Keep answers concise.' },
          ...formattedMessages,
        ],
        max_tokens: 300,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json({
        reply: `Groq Error (${res.status}): ${data?.error?.message || JSON.stringify(data)}`,
      });
    }

    const assistantReply = data?.choices?.[0]?.message?.content || 'No response generated.';
    return NextResponse.json({ reply: assistantReply });
  } catch (err: any) {
    return NextResponse.json({ reply: `Network Error: ${err.message}` });
  }
}
