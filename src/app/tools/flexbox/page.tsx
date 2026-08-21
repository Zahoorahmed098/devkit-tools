import FlexboxTool from '@/components/tools/FlexboxTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CSS Flexbox & Grid Layout Builder | DevKit Tools',
  description: 'Interactive CSS layout playground to visually build Flexbox and Grid layouts and copy code.',
};

export default function FlexboxPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <FlexboxTool />
      </div>
    </div>
  );
}
