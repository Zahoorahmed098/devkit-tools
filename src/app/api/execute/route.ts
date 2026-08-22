import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { language, version, sourceCode } = await req.json();

    const response = await fetch('https://emkc.org/api/v2/piston/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language,
        version: version || '*',
        files: [{ content: sourceCode }],
      }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to execute code.' },
      { status: 500 }
    );
  }
}
