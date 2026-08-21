import Base64Tool from '@/components/tools/Base64Tool';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online Base64 Encoder & Decoder | DevKit Tools',
  description: 'Encode and decode Base64 strings, or convert images directly to Data URLs.',
};

export default function Base64Page() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <Base64Tool />
      </div>
    </div>
  );
}
