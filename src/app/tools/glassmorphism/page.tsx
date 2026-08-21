import GlassmorphismTool from '@/components/tools/GlassmorphismTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free CSS Glassmorphism Generator | DevKit Tools',
  description: 'Design modern frosted glass UI components and generate copyable CSS code instantly.',
};

export default function GlassmorphismPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <GlassmorphismTool />
      </div>
    </div>
  );
}
