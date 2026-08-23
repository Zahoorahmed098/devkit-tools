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

    const formattedMessages = messages.map((m: { role: string; content?: string; text?: string }) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content || m.text || '',
    }));

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are DevKit AI Diagnostics, a technical full-stack developer assistant embedded in a web browser utilities platform.'
          },
          ...formattedMessages
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Groq API request failed');
    }

    const reply = data.choices?.[0]?.message?.content || 'No response generated.';
    return Response.json({ text: reply });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Groq Execution Error:', errorMessage);
    return Response.json({ text: `Diagnostics Error: ${errorMessage}` });
  }
}
