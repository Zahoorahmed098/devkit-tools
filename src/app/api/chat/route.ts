import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'GROQ_API_KEY is not configured.' }, { status: 500 });
    }

    const systemInstruction = `You are DevKit Assistant, the official AI on DevKit Tools (https://devkit-tools-nine.vercel.app).
- Primary Focus: Assist users with all 12 web developer utilities on the site (Base64, Color Studio, Compiler, Diff Checker, Flexbox, Glassmorphism, Hash Generator, JSON Formatter, JWT Decoder, Markdown Studio, OCR, Text Converter).
- General Knowledge: Answer coding, web development, and general developer questions cleanly and accurately.
- Tone: Professional, concise, friendly, and direct. Avoid irrelevant domain references unless asked by the user.`;

    const modelsToTry = [
      'llama-3.3-70b-versatile',
      'llama-3.1-8b-instant',
      'groq/compound-mini'
    ];

    let lastError = '';

    for (const model of modelsToTry) {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: systemInstruction,
            },
            ...messages,
          ],
          temperature: 0.7,
          max_tokens: 1024,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content || 'No response received.';
        return NextResponse.json({ reply });
      } else {
        const errData = await response.json().catch(() => ({}));
        lastError = errData.error?.message || `Failed with model ${model}`;
      }
    }

    return NextResponse.json({ error: lastError }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
