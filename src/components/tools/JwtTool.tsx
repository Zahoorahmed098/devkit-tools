'use client';
import { useState } from 'react';
import { ShieldCheck, Copy, Check, AlertCircle, KeyRound, HelpCircle, Trash2 } from 'lucide-react';

export default function JwtTool() {
  const [jwt, setJwt] = useState('');
  const [copiedHeader, setCopiedHeader] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);

  const sampleJwt =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjI1MjQ2MDgwMDB9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

  const parseJwt = () => {
    if (!jwt.trim()) return { header: null, payload: null, error: null, expired: null };

    const parts = jwt.trim().split('.');
    if (parts.length !== 3) {
      return { header: null, payload: null, error: 'Invalid JWT format. A valid token must contain 3 dot-separated parts.', expired: null };
    }

    try {
      const base64UrlDecode = (str: string) => {
        let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) {
          base64 += '=';
        }
        return decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
      };

      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));

      let expired = false;
      if (payload.exp) {
        expired = Date.now() >= payload.exp * 1000;
      }

      return { header, payload, error: null, expired };
    } catch (e) {
      return { header: null, payload: null, error: 'Failed to decode token payload or header.', expired: null };
    }
  };

  const { header, payload, error, expired } = parseJwt();

  const copyToClipboard = (data: any, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <KeyRound className="text-blue-400" size={20} /> JWT Token Inspector
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setJwt(sampleJwt)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-semibold text-white"
          >
            Load Sample
          </button>
          <button
            onClick={() => setJwt('')}
            className="px-2.5 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg text-xs flex items-center gap-1"
          >
            <Trash2 size={14} /> Clear
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-mono text-slate-400">Encoded JWT Token</label>
        <textarea
          value={jwt}
          onChange={(e) => setJwt(e.target.value)}
          placeholder="Paste encoded JWT or click Load Sample above..."
          className="w-full h-28 bg-[#090d16] border border-slate-800 rounded-xl p-3 font-mono text-xs text-purple-300 focus:outline-none focus:border-purple-500 break-all"
        />
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-lg flex items-center gap-2">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {payload && (
        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-800/80">
          <ShieldCheck size={16} className={expired ? 'text-red-400' : 'text-green-400'} />
          <span>Status:</span>
          <span className={expired ? 'text-red-400' : 'text-green-400'}>
            {expired === null ? 'No Expiration Claim (exp)' : expired ? 'Expired Token' : 'Active / Valid Expiration'}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Header (Algorithm)</span>
            {header && (
              <button
                onClick={() => copyToClipboard(header, setCopiedHeader)}
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                {copiedHeader ? <Check size={12} /> : <Copy size={12} />} Copy
              </button>
            )}
          </div>
          <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-red-400 h-44 overflow-y-auto">
            {header ? JSON.stringify(header, null, 2) : '// Decoded header will appear here'}
          </pre>
        </div>

        {/* Payload */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Payload (User Data Claims)</span>
            {payload && (
              <button
                onClick={() => copyToClipboard(payload, setCopiedPayload)}
                className="text-xs text-blue-400 hover:underline flex items-center gap-1"
              >
                {copiedPayload ? <Check size={12} /> : <Copy size={12} />} Copy
              </button>
            )}
          </div>
          <pre className="p-3 bg-[#090d16] border border-slate-800 rounded-xl text-xs font-mono text-purple-400 h-44 overflow-y-auto">
            {payload ? JSON.stringify(payload, null, 2) : '// Decoded payload will appear here'}
          </pre>
        </div>
      </div>

      {/* Guide Section */}
      <div className="pt-6 border-t border-slate-800/80 space-y-3 text-xs text-slate-400">
        <h3 className="font-bold text-slate-200 flex items-center gap-1.5 text-sm">
          <HelpCircle size={16} className="text-blue-400" /> What is a JWT Token?
        </h3>
        <p className="leading-relaxed">
          JSON Web Tokens (JWT) are a compact, URL-safe way of representing claims between two parties. They consist of three parts separated by dots: a Header, a Payload, and a Signature. This tool safely decodes the token locally in your browser without sending any credentials to external servers.
        </p>
      </div>
    </div>
  );
}
