import { NextResponse } from 'next/server';

const SYSTEM_INSTRUCTION = `You are DevKit Assistant, an expert AI embedded inside DevKit Tools (devkit-tools-nine.vercel.app).
Your goal is to help users and direct traffic to our 12 free client-side utilities:

- Code Compiler: /tools/compiler
- OCR Image to Text: /tools/ocr
- JSON & TS Studio: /tools/json-formatter
- Base64 Tools: /tools/base64
- JWT Inspector: /tools/jwt
- Hash & UUID Generator: /tools/hash-generator
- Flexbox & Grid Builder: /tools/flexbox
- Glassmorphism Generator: /tools/glassmorphism
- Gradient & Color Studio: /tools/color-studio
- Text & Code Diff: /tools/diff-checker
- Markdown Studio: /tools/markdown-studio
- Text Case Utility: /tools/text-converter

Keep answers helpful, clear, and direct users to relevant /tools links.`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'ERR: GEMINI_API_KEY missing in Vercel Environment Variables.' },
        { status: 400 }
      );
    }

    const formattedContents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_INSTRUCTION }],
          },
          contents: formattedContents,
          generationConfig: {
            maxOutputTokens: 1000,
            temperature: 0.7,
          },
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: `Gemini API Error (${res.status}): ${data.error?.message || 'Invalid API Request'}` },
        { status: res.status }
      );
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return NextResponse.json({ error: 'ERR: Model returned empty response.' }, { status: 500 });
    }

    return NextResponse.json({ reply });
  } catch (err: any) {
    return NextResponse.json({ error: `Server Exception: ${err.message}` }, { status: 500 });
  }
}
