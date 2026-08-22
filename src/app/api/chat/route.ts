import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastUserMessage = messages[messages.length - 1]?.content || 'Hello';

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(
      `You are DevKit Assistant, a helpful AI for developers. Keep answers concise.\nUser: ${lastUserMessage}`
    );
    const responseText = result.response.text();

    return NextResponse.json({ role: 'assistant', content: responseText });
  } catch (error: any) {
    if (error?.status === 429 || error?.message?.includes('429')) {
      return NextResponse.json({
        role: 'assistant',
        content: 'DevKit Assistant is receiving high traffic right now. Please wait 15–20 seconds and try your message again!',
      });
    }
    return NextResponse.json({
      role: 'assistant',
      content: 'DevKit Assistant is currently updating. Please try again shortly.',
    });
  }
}
