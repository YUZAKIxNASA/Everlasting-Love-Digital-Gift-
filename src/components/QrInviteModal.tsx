import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, X } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';

interface QrInviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QrInviteModal: React.FC<QrInviteModalProps> = ({ isOpen, onClose }) => {
  const defaultUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?entry=qr`
      : 'https://example.com/?entry=qr';

  const [inviteUrl, setInviteUrl] = useState(defaultUrl);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const safeUrl = inviteUrl.trim() || defaultUrl;
    QRCode.toDataURL(safeUrl, {
      width: 280,
      margin: 2,
      color: {
        dark: '#4A192C',
        light: '#FFFDFB',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [isOpen, inviteUrl, defaultUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl.trim() || defaultUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = 'birthday-surprise-qr.png';
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A192C]/35 backdrop-blur-xs p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="romantic-card relative w-full max-w-[540px] rounded-[28px] p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close QR invitation modal"
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEDD] bg-[#FFF5F8] text-[#7C4A5D] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] focus-visible:outline-2 focus-visible:outline-[#D8336F]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-medium text-[#9E6E80]">
          <QrCode className="h-4 w-4 text-[#D8336F]" />
          <span>QR Code Entry Point</span>
          <span aria-hidden="true">·</span>
          <span>Scannable Keepsake Link</span>
        </div>

        <h2
          id="qr-modal-title"
          className="font-handwritten mt-2 text-4xl font-bold text-[#4A192C]"
        >
          Open via Secret QR Code
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#7C4A5D]">
          Print or tuck this QR code inside a birthday card for {giftConfig.recipientName}. Scanning
          it opens this surprise experience with a special QR invitation greeting.
        </p>

        <div className="mt-6 flex items-center gap-6">
          <div className="flex h-[204px] w-[204px] shrink-0 items-center justify-center rounded-[22px] border border-[#F3CEDD] bg-[#FFFDFB] p-3">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Scannable QR code linking to this birthday surprise website"
                className="h-full w-full rounded-xl object-contain"
              />
            ) : (
              <span className="text-xs text-[#9E6E80]">Generating QR code...</span>
            )}
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <label
                htmlFor="qr-target-url"
                className="block text-xs font-semibold text-[#4A192C]"
              >
                Destination URL
              </label>
              <input
                id="qr-target-url"
                type="url"
                value={inviteUrl}
                onChange={(e) => setInviteUrl(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-3.5 py-2.5 text-sm text-[#4A192C] focus:border-[#D8336F] focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-[#9E6E80]">
                Appending <span className="font-time text-[#7C4A5D]">?entry=qr</span> shows a warm
                QR invitation welcome note on arrival.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF5F8] px-4 py-2.5 text-sm font-medium text-[#4A192C] transition-colors hover:bg-[#FCE4EE] whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="h-4 w-4 text-[#D8336F]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D8336F] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#BD235B] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Save QR PNG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
