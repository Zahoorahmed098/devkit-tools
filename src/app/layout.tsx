import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'DevKit Tools - Free Online Developer Utilities',
  description: 'Fast, secure client-side developer utilities including JSON Formatter, Base64, Diff Checker, and AI Assistant.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5681834575283023"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="bg-slate-950 text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
