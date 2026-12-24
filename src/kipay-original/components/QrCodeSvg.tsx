import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { DownloadIcon } from './Icons';

interface QrCodeSvgProps {
  payload: string;
  size?: number;
  downloadFileName?: string;
  margin?: number;
  borderRadius?: number;
}

export function QrCodeSvg({
  payload,
  size = 240,
  downloadFileName,
  margin = 1,
  borderRadius = 8,
}: QrCodeSvgProps) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(payload, {
      errorCorrectionLevel: 'M',
      margin,
      width: size * 2,
      color: { dark: '#0B1F3A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [payload, size, margin]);

  if (!dataUrl) {
    return (
      <div style={{ width: size, height: size, background: '#FFFFFF', borderRadius, display: 'grid', placeItems: 'center', fontSize: 13, color: '#64748B' }}>
        QR...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, lineHeight: 0 }}>
      <div style={{ position: 'relative', width: size, height: size, lineHeight: 0 }}>
        <img
          src={dataUrl}
          alt="QR"
          width={size}
          height={size}
          style={{ display: 'block', width: size, height: size, borderRadius }}
        />
      </div>
      {downloadFileName && (
        <a href={dataUrl} download={`${downloadFileName}.png`} className="kp-btn kp-btn-outline kp-btn-sm" style={{ background: '#FFFFFF' }}>
          <DownloadIcon size={15} /> Tải mã QR
        </a>
      )}
    </div>
  );
}
