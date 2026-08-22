import './globals.css';
import AiChat from '@/components/AiChat';

export const metadata = {
  title: 'DevKit Tools',
  description: 'Free developer and design utilities',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#090d16] text-slate-100 antialiased">
        {children}
        <AiChat />
      </body>
    </html>
  );
}
