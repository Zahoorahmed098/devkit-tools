'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

const LANGUAGES = [
  {
    id: 'javascript',
    name: 'JavaScript (Browser)',
    defaultCode: '// Write standard executable JavaScript\nconst numbers = [1, 2, 3, 4, 5];\nconst squared = numbers.map(n => n * n);\nconsole.log("Squared numbers:", squared);',
  },
  {
    id: 'python',
    name: 'Python 3',
    defaultCode: 'print("Hello from Python!")\n\nfor i in range(1, 4):\n    print(f"Count: {i}")',
  },
  {
    id: 'cpp',
    name: 'C++',
    defaultCode: '#include <iostream>\n\nint main() {\n    std::cout << "Hello from C++!\\n";\n    return 0;\n}',
  },
  {
    id: 'java',
    name: 'Java',
    defaultCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java!");\n    }\n}',
  },
];

export default function CodeCompiler() {
  const [lang, setLang] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(LANGUAGES[0].defaultCode);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleLangChange = (id: string) => {
    const selected = LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
    setLang(selected);
    setCode(selected.defaultCode);
    setOutput('');
  };

  const runCode = async () => {
    setLoading(true);
    setOutput('Running code...');
    setIsError(false);

    if (lang.id === 'javascript') {
      try {
        let logs: string[] = [];
        const customConsole = {
          log: (...args: any[]) =>
            logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : a)).join(' ')),
          error: (...args: any[]) => {
            setIsError(true);
            logs.push('Error: ' + args.join(' '));
          },
          warn: (...args: any[]) => logs.push('Warning: ' + args.join(' ')),
        };

        const runFn = new Function('console', code);
        runFn(customConsole);

        setOutput(logs.join('\n') || 'Executed successfully with no output.');
      } catch (err: any) {
        setIsError(true);
        setOutput(err.toString());
      } finally {
        setLoading(false);
      }
      return;
    }

    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang.id,
          sourceCode: code,
        }),
      });

      const data = await res.json();
      const runResult = data.run;

      if (runResult) {
        if (runResult.stderr) {
          setIsError(true);
          setOutput(runResult.stderr);
        } else {
          setOutput(runResult.output || 'Code executed successfully with no output.');
        }
      } else {
        setIsError(true);
        setOutput(data.error || 'Execution error.');
      }
    } catch (err: any) {
      setIsError(true);
      setOutput('Failed to reach execution backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 p-4">
      <header className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <h1 className="text-xl font-bold">DevKit Live Compiler</h1>
        <div className="flex items-center gap-3">
          <select
            value={lang.id}
            onChange={(e) => handleLangChange(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none"
          >
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
          <button
            onClick={runCode}
            disabled={loading}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Run
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 pt-4 min-h-0">
        <div className="border border-zinc-800 rounded-lg overflow-hidden flex flex-col">
          <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 text-xs font-mono text-zinc-400">
            Editor ({lang.name})
          </div>
          <div className="flex-1 min-h-[300px]">
            <Editor
              height="100%"
              theme="vs-dark"
              language={lang.id}
              value={code}
              onChange={(v) => setCode(v || '')}
              options={{ minimap: { enabled: false }, fontSize: 14 }}
            />
          </div>
        </div>

        <div className="border border-zinc-800 rounded-lg overflow-hidden flex flex-col bg-zinc-900">
          <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 text-xs font-mono text-zinc-400 flex items-center justify-between">
            <span>Terminal Output</span>
            {isError ? (
              <span className="text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Error
              </span>
            ) : output && !loading ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Success
              </span>
            ) : null}
          </div>
          <pre className={`p-4 font-mono text-sm flex-1 overflow-auto whitespace-pre-wrap ${isError ? 'text-red-400' : 'text-zinc-200'}`}>
            {output || 'Click "Run" to view execution results or errors here.'}
          </pre>
        </div>
      </div>
    </div>
  );
}
