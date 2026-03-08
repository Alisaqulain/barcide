'use client';

import { useState, useEffect } from 'react';

export default function QRCodeCard({ label, url }) {
  const [dataUrl, setDataUrl] = useState(null);

  useEffect(() => {
    import('qrcode').then((QRCode) => {
      QRCode.default.toDataURL(url, {
        width: 280,
        margin: 2,
        errorCorrectionLevel: 'H',
      }).then(setDataUrl).catch(() => setDataUrl(null));
    });
  }, [url]);

  const download = () => {
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${label.replace(/\s+/g, '-').toLowerCase()}-qr.png`;
    a.click();
  };

  if (!dataUrl) return <div className="bg-white/5 rounded-lg p-4 animate-pulse h-64" />;

  return (
    <div className="bg-white/5 border border-gold/20 rounded-lg p-4 flex flex-col items-center">
      <p className="text-gold font-semibold mb-2 text-center">{label}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dataUrl} alt={label} className="w-40 h-40 bg-white rounded mb-3" />
      <p className="text-cream/60 text-xs mb-3 text-center break-all max-w-full truncate" title={url}>
        {url}
      </p>
      <button
        type="button"
        onClick={download}
        className="px-4 py-2 bg-gold text-charcoal text-sm font-medium rounded hover:bg-gold/90"
      >
        Download
      </button>
    </div>
  );
}
