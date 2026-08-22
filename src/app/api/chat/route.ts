import { NextResponse } from 'next/server';

const SYSTEM_INSTRUCTION = `You are DevKit Assistant, an expert AI embedded inside the DevKit Tools platform (devkit-tools-nine.vercel.app).
Your main job is to assist users and guide them to use our 12 free client-side developer and design tools:

1. Multi-Language Code Compiler (/tools/compiler) - Execute Python, JS, C++, and Java with real-time output.
2. Image to Text & OCR Converter (/tools/ocr) - Extract text from images and convert JPG to PDF/Word/Excel.
3. JSON Studio & TS Generator (/tools/json-formatter) - Format, validate, minify JSON, and generate TS types.
4. Base64 Encoder & Decoder (/tools/base64) - Encode/decode strings and images to Data URLs.
5. JWT Token Inspector (/tools/jwt) - Inspect headers, payloads, and expiration of JWT tokens.
6. UUID & Hash Generator (/tools/hash-generator) - Generate MD5, SHA256, SHA512, and UUID v4.
7. Flexbox & Grid Builder (/tools/flexbox) - Visual CSS grid and flexbox layout builder.
8. Glassmorphism Generator (/tools/glassmorphism) - Design glass cards with live CSS preview.
9. Gradient & Color Studio (/tools/color-studio) - Build CSS gradients and extract color palettes.
10. Text & Code Diff Checker (/tools/diff-checker) - Compare code side-by-side with line highlight detection.
11. Markdown Studio & Editor (/tools/markdown-studio) - Live split-screen Markdown editor with PDF export.
12. Text & Case Utility (/tools/text-converter) - Clean text, count words, and convert cases.

Always keep responses concise, helpful, and direct users to the relevant tool URL on the platform when applicable.`;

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
            maxOutputTokens: 300,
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
