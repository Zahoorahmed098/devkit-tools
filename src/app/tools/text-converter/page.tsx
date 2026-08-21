import TextConverterTool from '@/components/tools/TextConverterTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Text & Case Converter + Word Counter | DevKit Tools',
  description: 'Convert letter case, count characters, words, and calculate reading time.',
};

export default function TextConverterPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <TextConverterTool />
      </div>
    </div>
  );
}
