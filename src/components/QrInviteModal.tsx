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
      width: 240,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A192C]/35 backdrop-blur-xs p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="romantic-card relative max-h-[92vh] w-full max-w-[470px] overflow-y-auto rounded-[24px] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close QR invitation modal"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEDD] bg-[#FFF5F8] text-[#7C4A5D] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] focus-visible:outline-2 focus-visible:outline-[#D8336F] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-1.5 pr-10 text-xs font-medium text-[#9E6E80]">
          <QrCode className="h-3.5 w-3.5 text-[#D8336F]" />
          <span>QR Code Entry Point</span>
          <span aria-hidden="true">·</span>
          <span>Scannable Link</span>
        </div>

        <h2
          id="qr-modal-title"
          className="font-handwritten mt-1.5 text-3xl font-bold text-[#4A192C]"
        >
          Open via Secret QR Code
        </h2>
        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#7C4A5D]">
          Print or tuck this QR code inside a birthday card for {giftConfig.recipientName}. Scanning
          it opens this surprise experience with a warm QR invitation greeting.
        </p>

        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="flex h-[164px] w-[164px] shrink-0 items-center justify-center rounded-[18px] border border-[#F3CEDD] bg-[#FFFDFB] p-2.5">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Scannable QR code linking to this birthday surprise website"
                className="h-full w-full rounded-lg object-contain"
              />
            ) : (
              <span className="text-xs text-[#9E6E80]">Generating QR...</span>
            )}
          </div>

          <div className="w-full flex-1 space-y-3">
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
                className="mt-1 w-full rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-3 py-2 text-xs text-[#4A192C] focus:border-[#D8336F] focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-[#9E6E80]">
                Appending <span className="font-time text-[#7C4A5D]">?entry=qr</span> shows a QR
                welcome greeting.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-[#FFF5F8] px-3.5 py-2 text-xs font-medium text-[#4A192C] transition-colors hover:bg-[#FCE4EE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#D8336F]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#D8336F] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#BD235B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save QR PNG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
