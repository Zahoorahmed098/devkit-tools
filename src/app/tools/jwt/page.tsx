import JwtTool from '@/components/tools/JwtTool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online JWT Token Inspector & Decoder | DevKit Tools',
  description: 'Safely parse, decode, and check expiration for JSON Web Tokens locally in your browser.',
};

export default function JwtPage() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <JwtTool />
      </div>
    </div>
  );
}
