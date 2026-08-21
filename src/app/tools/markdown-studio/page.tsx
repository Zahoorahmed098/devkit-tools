import MarkdownTool from '@/components/tools/MarkdownTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online Markdown Editor | DevKit Tools',
  description: 'Write and edit Markdown online with instant clipboard copying features.',
};

export default function MarkdownPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <MarkdownTool />
      </div>
    </div>
  );
}
