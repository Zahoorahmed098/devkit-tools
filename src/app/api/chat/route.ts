import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = await generateText({
      model: google('gemini-2.5-flash'),
      system: 'You are DevKit AI Diagnostics, an expert full-stack developer assistant embedded inside a mobile-friendly browser utilities platform. Analyze user questions and attached screenshots precisely to diagnose code or UI layout problems.',
      messages: messages.map((m: any) => {
        if (m.image) {
          return {
            role: m.role,
            content: [
              { type: 'text', text: m.text || 'Analyze this screenshot and diagnose UI layout or execution issues.' },
              { type: 'image', image: m.image }
            ]
          };
        }
        return { role: m.role, content: m.text };
      }),
    });

    return Response.json({ text: result.text });
  } catch (error: any) {
    console.error('AI API Error:', error);
    return Response.json({ text: `API Error: ${error.message || 'Failed to process request'}` }, { status: 500 });
  }
}
