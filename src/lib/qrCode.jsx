import React, { useMemo } from 'react';
import qrcode from 'qrcode-generator';

// Past this length the squares get too small for a phone camera to read reliably.
const MAX_SCANNABLE_LENGTH = 1100;

// Drawn locally: the link contains the gift itself, so it must not go to an outside QR service.
export const QrCodeSvg = ({ value = '', size = 220, fgColor = '#561D2B', bgColor = '#FFFFFF' }) => {
  const qr = useMemo(() => {
    if (!value || value.length > MAX_SCANNABLE_LENGTH) return null;
    const code = qrcode(0, 'L');
    code.addData(value);
    code.make();
    const count = code.getModuleCount();
    let path = '';
    for (let y = 0; y < count; y++) {
      for (let x = 0; x < count; x++) {
        if (code.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
      }
    }
    return { count, path };
  }, [value]);

  if (!qr) return null;

  return (
    <div style={{ display: 'inline-block', background: bgColor, padding: '8px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)', maxWidth: '100%' }}>
      <svg
        role="img"
        aria-label="Scan to open digital gift"
        viewBox={`-4 -4 ${qr.count + 8} ${qr.count + 8}`}
        shapeRendering="crispEdges"
        style={{ display: 'block', width: `${size}px`, maxWidth: '100%', height: 'auto' }}
      >
        <path d={qr.path} fill={fgColor} />
      </svg>
    </div>
  );
};
