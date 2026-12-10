import React from 'react';

interface FloatingDecorItem {
  id: number;
  kind: 'heart' | 'flower' | 'star';
  left: string;
  top: string;
  size: number;
  delay: string;
  opacity: number;
}

const DECOR_ITEMS: FloatingDecorItem[] = [
  { id: 1, kind: 'heart', left: '4%', top: '14%', size: 22, delay: '0s', opacity: 0.42 },
  { id: 2, kind: 'flower', left: '92%', top: '12%', size: 26, delay: '1.1s', opacity: 0.45 },
  { id: 3, kind: 'star', left: '10%', top: '52%', size: 18, delay: '2.2s', opacity: 0.42 },
  { id: 4, kind: 'heart', left: '94%', top: '44%', size: 20, delay: '0.6s', opacity: 0.38 },
  { id: 5, kind: 'flower', left: '6%', top: '82%', size: 24, delay: '1.8s', opacity: 0.42 },
  { id: 6, kind: 'star', left: '89%', top: '76%', size: 20, delay: '2.9s', opacity: 0.45 },
  { id: 7, kind: 'heart', left: '48%', top: '6%', size: 16, delay: '1.5s', opacity: 0.34 },
  { id: 8, kind: 'flower', left: '22%', top: '90%', size: 20, delay: '0.4s', opacity: 0.36 },
  { id: 9, kind: 'heart', left: '78%', top: '89%', size: 18, delay: '2.4s', opacity: 0.36 },
];

export const AmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {DECOR_ITEMS.map((item) => (
        <div
          key={item.id}
          className="animate-float-slow absolute"
          style={{
            left: item.left,
            top: item.top,
            opacity: item.opacity,
            animationDelay: item.delay,
          }}
        >
          {item.kind === 'heart' && (
            <svg width={item.size} height={item.size} viewBox="0 0 28 28" fill="none">
              <path
                d="M14 24.2C14 24.2 3.5 17.5 3.5 10.3C3.5 6.8 6.2 4.2 9.4 4.2C11.5 4.2 13.2 5.3 14 7C14.8 5.3 16.5 4.2 18.6 4.2C21.8 4.2 24.5 6.8 24.5 10.3C24.5 17.5 14 24.2 14 24.2Z"
                fill="#F7A8C4"
                stroke="#C96A8E"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {item.kind === 'flower' && (
            <svg width={item.size} height={item.size} viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="9.5" r="4.6" fill="#FFD3E2" stroke="#CC7897" strokeWidth="1.3" />
              <circle cx="22.2" cy="14" r="4.6" fill="#FFD3E2" stroke="#CC7897" strokeWidth="1.3" />
              <circle cx="19.8" cy="21.2" r="4.6" fill="#FFD3E2" stroke="#CC7897" strokeWidth="1.3" />
              <circle cx="12.2" cy="21.2" r="4.6" fill="#FFD3E2" stroke="#CC7897" strokeWidth="1.3" />
              <circle cx="9.8" cy="14" r="4.6" fill="#FFD3E2" stroke="#CC7897" strokeWidth="1.3" />
              <circle cx="16" cy="16" r="3.4" fill="#FCE59B" stroke="#C79855" strokeWidth="1.2" />
            </svg>
          )}
          {item.kind === 'star' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5L14.3 9.1L21 11.5L14.3 13.9L12 20.5L9.7 13.9L3 11.5L9.7 9.1L12 2.5Z"
                fill="#FDE7A9"
                stroke="#D4A662"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
