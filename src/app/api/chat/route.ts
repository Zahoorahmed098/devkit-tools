import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: google('gemini-1.5-flash'),
    system: 'You are DevKit Assistant, a helpful AI embedded in a developer utility website. Keep responses concise, accurate, and focused on developer utilities and debugging.',
    messages,
  });

  return result.toDataStreamResponse();
}
