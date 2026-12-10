import React, { useState } from 'react';

interface IllustrationFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export const IllustrationFrame: React.FC<IllustrationFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle = 'Birthday Illustration',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[24px] bg-[#FFF5F8] border border-[#F5D4E2] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65)] ${aspectClassName} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-contain ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FFF5F8] to-[#FCE4EE] p-6 text-center">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
            <path
              d="M28 48C28 48 8 35.2 8 21.4C8 14.8 13.2 10 19.4 10C23.3 10 26.5 12.1 28 15.2C29.5 12.1 32.7 10 36.6 10C42.8 10 48 14.8 48 21.4C48 35.2 28 48 28 48Z"
              fill="#F9B4CD"
              stroke="#6D3B47"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-handwritten text-2xl text-[#6D3B47]">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
};
