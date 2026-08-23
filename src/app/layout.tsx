import './globals.css';
import Navbar from '@/components/Navbar';
import AiAssistant from '@/components/AiAssistant';

export const metadata = {
  title: 'DevKit Tools - Client-Side Utilities',
  description: 'High-performance, privacy-first developer tools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col antialiased overflow-x-hidden max-w-full">
        <Navbar />
        <div className="flex-1 w-full max-w-full overflow-x-hidden px-2 sm:px-4">
          {children}
        </div>
        <AiAssistant />
      </body>
    </html>
  );
}
