import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'DevKit Tools - High-Performance Developer Utilities',
  description: 'Client-side developer utilities with integrated AI diagnostic assistance.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased overflow-x-hidden">
        <Navbar />
        <div className="flex-1 w-full max-w-full overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
