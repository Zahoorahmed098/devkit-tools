import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return Response.json({ 
        text: "Groq AI Diagnostics offline: GROQ_API_KEY environment variable is missing on Vercel." 
      });
    }

    const groq = createGroq({ apiKey });

    const result = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      system: 'You are DevKit AI Diagnostics, a full-stack developer assistant built into a mobile browser utilities platform. Help users diagnose layout and utility execution issues.',
      messages: messages.map((m: any) => ({
        role: m.role,
        content: m.text || m.content || ''
      })),
    });

    return Response.json({ text: result.text });
  } catch (error: any) {
    console.error('Groq AI API Error:', error);
    return Response.json({ text: `Diagnostics Error: ${error.message || 'Failed to query Groq AI.'}` });
  }
}
