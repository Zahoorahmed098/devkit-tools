'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdBanner() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className="w-full text-center overflow-hidden my-2">
      <style jsx global>{`
        ins.adsbygoogle[data-ad-status='unfilled'] {
          display: none !important;
        }
      `}</style>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-5681834575283023"
        data-ad-slot="6088290370"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
