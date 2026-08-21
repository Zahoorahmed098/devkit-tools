import HashTool from '@/components/tools/HashTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UUID v4 Generator | DevKit Tools',
  description: 'Generate secure cryptographically random UUID v4 identifiers instantly in your browser.',
};

export default function HashPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <HashTool />
      </div>
    </div>
  );
}
