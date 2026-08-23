import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return Response.json({ 
        text: "Diagnostics Status: GROQ_API_KEY is missing in Vercel environment variables. Please check your Vercel project settings." 
      });
    }

    const groq = createGroq({ apiKey });

    const result = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      system: 'You are DevKit AI Diagnostics, a technical full-stack developer assistant embedded in a web browser utilities platform. Assist users with code, layout, and tool operations.',
      messages: messages.map((m: any) => ({
        role: m.role,
        content: typeof m.content === 'string' ? m.content : (m.text || '')
      })),
    });

    return Response.json({ text: result.text });
  } catch (error: any) {
    console.error('Groq Execution Error:', error);
    return Response.json({ text: `Diagnostics Error: ${error.message || 'Failed to process via Groq API.'}` });
  }
}
