import JsonFormatterTool from '@/components/tools/JsonFormatterTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online JSON Formatter & Validator | DevKit Tools',
  description: 'Format, beautify, minify, and validate JSON data online in real time.',
};

export default function JsonFormatterPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <JsonFormatterTool />
      </div>
    </div>
  );
}
