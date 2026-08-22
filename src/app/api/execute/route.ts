import { NextResponse } from 'next/server';

const JUDGE0_LANG_IDS: Record<string, number> = {
  python: 71,     // Python 3.8.1
  cpp: 54,        // C++ (GCC 9.2.0)
  java: 62,       // Java (OpenJDK 13.0.1)
};

export async function POST(req: Request) {
  try {
    const { language, sourceCode } = await req.json();

    const langId = JUDGE0_LANG_IDS[language];
    if (!langId) {
      return NextResponse.json(
        { error: 'Language not supported on server backend.' },
        { status: 400 }
      );
    }

    // Call Judge0 public submission endpoint (wait=true returns immediate result)
    const response = await fetch(
      'https://judge0-ce.p.rapidapi.com/submissions?wait=true&fields=*',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
          'X-RapidAPI-Key': process.env.RAPIDAPI_KEY || '',
        },
        body: JSON.stringify({
          language_id: langId,
          source_code: Buffer.from(sourceCode).toString('base64'),
        }),
      }
    );

    const data = await response.json();

    const stdout = data.stdout ? Buffer.from(data.stdout, 'base64').toString('utf-8') : '';
    const stderr = data.stderr ? Buffer.from(data.stderr, 'base64').toString('utf-8') : '';
    const compileOutput = data.compile_output ? Buffer.from(data.compile_output, 'base64').toString('utf-8') : '';

    return NextResponse.json({
      run: {
        output: stdout || compileOutput || stderr,
        stderr: stderr || (data.status?.id > 3 ? data.status.description : ''),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Execution request failed.' },
      { status: 500 }
    );
  }
}
