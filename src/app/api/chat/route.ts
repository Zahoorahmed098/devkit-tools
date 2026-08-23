import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'GROQ_API_KEY is not configured.' }, { status: 500 });
    }

    const systemInstruction = `You are DevKit Assistant, the official AI on DevKit Tools (https://devkit-tools-nine.vercel.app).
- Primary Focus: Help users navigate and use the 12 DevKit developer tools. If users attach/upload a screenshot of a code error or UI issue, carefully analyze the image/code, identify the bug or exception, and give a step-by-step solution.
- General Knowledge: Answer software development, programming, and technical queries clearly.
- Tone: Professional, concise, helpful, and direct.`;

    // Detect if any message contains an image payload
    const hasImage = messages.some((msg: any) => Array.isArray(msg.content));

    // Select models based on whether an image was uploaded
    const modelsToTry = hasImage
      ? ['llama-3.2-11b-vision-preview', 'llama-3.3-70b-versatile']
      : ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'groq/compound-mini'];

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
