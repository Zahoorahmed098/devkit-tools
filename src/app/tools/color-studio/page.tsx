import ColorTool from '@/components/tools/ColorTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CSS Gradient & Color Studio | DevKit Tools',
  description: 'Design linear CSS gradients, generate custom color schemes, and copy production ready code.',
};

export default function ColorPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <ColorTool />
      </div>
    </div>
  );
}
