import DiffCheckerTool from '@/components/tools/DiffCheckerTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online Text & Code Diff Checker | DevKit Tools',
  description: 'Compare two text or code snippets line-by-line and identify differences instantly.',
};

export default function DiffCheckerPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <DiffCheckerTool />
      </div>
    </div>
  );
}
