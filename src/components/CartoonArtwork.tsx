import React from 'react';

interface CartoonGiftBoxSvgProps {
  styleVariant: 'strawberry' | 'vanilla-dots' | 'rose-gold';
  isOpen: boolean;
  className?: string;
}

export const CartoonGiftBoxSvg: React.FC<CartoonGiftBoxSvgProps> = ({
  styleVariant,
  isOpen,
  className = 'w-44 h-44',
}) => {
  const themes = {
    strawberry: {
      boxFill: '#FCD5E4',
      boxShade: '#F6B8D0',
      lidFill: '#F9C4D8',
      ribbon: '#E05387',
      ribbonHighlight: '#F48EB3',
      detail: '#FFF7FA',
    },
    'vanilla-dots': {
      boxFill: '#FFF7EE',
      boxShade: '#F6E5D4',
      lidFill: '#FFEBD9',
      ribbon: '#EB78A0',
      ribbonHighlight: '#F8ABC5',
      detail: '#F497B8',
    },
    'rose-gold': {
      boxFill: '#FBE1E5',
      boxShade: '#F1C5CD',
      lidFill: '#F6D1D8',
      ribbon: '#D99B66',
      ribbonHighlight: '#F2C79B',
      detail: '#FFF5E8',
    },
  };

  const t = themes[styleVariant];

  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
      {/* Ground soft blush shadow */}
      <ellipse cx="110" cy="196" rx="68" ry="11" fill="#F4C7D8" opacity="0.55" />

      {/* Sparkles & mini hearts popping out when opened */}
      <g
        style={{
          transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease',
          transform: isOpen ? 'translateY(-18px) scale(1)' : 'translateY(14px) scale(0.5)',
          opacity: isOpen ? 1 : 0,
          transformOrigin: '110px 95px',
        }}
      >
        <path
          d="M110 46C110 46 98 38.4 98 30.8C98 27 101 24.4 104.5 24.4C107 24.4 109 25.8 110 27.9C111 25.8 113 24.4 115.5 24.4C119 24.4 122 27 122 30.8C122 38.4 110 46 110 46Z"
          fill="#EC6A99"
          stroke="#6D3B47"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M72 64L74.4 70.6L81 73L74.4 75.4L72 82L69.6 75.4L63 73L69.6 70.6L72 64Z"
          fill="#FCE29A"
          stroke="#6D3B47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M150 58L152 63.5L157.5 65.5L152 67.5L150 73L148 67.5L142.5 65.5L148 63.5L150 58Z"
          fill="#FCE29A"
          stroke="#6D3B47"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Main Box Base */}
      <rect
        x="48"
        y="102"
        width="124"
        height="88"
        rx="14"
        fill={t.boxFill}
        stroke="#6D3B47"
        strokeWidth="3.2"
      />
      {/* Subtle shaded bottom curve */}
      <path
        d="M50 172C50 182 56 188 64 188H156C164 188 170 182 170 172V165H50V172Z"
        fill={t.boxShade}
      />

      {/* Pattern unique per box */}
      {styleVariant === 'vanilla-dots' && (
        <g fill={t.detail} opacity="0.65">
          <circle cx="68" cy="124" r="5" />
          <circle cx="78" cy="154" r="4.5" />
          <circle cx="65" cy="172" r="4" />
          <circle cx="152" cy="124" r="5" />
          <circle cx="144" cy="154" r="4.5" />
          <circle cx="156" cy="172" r="4" />
        </g>
      )}
      {styleVariant === 'strawberry' && (
        <g fill={t.detail} opacity="0.85">
          <path d="M72 136C72 136 64 131 64 126.5C64 124.2 66 122.6 68.1 122.6C69.7 122.6 71.1 123.6 72 125C72.9 123.6 74.3 122.6 75.9 122.6C78 122.6 80 124.2 80 126.5C80 131 72 136 72 136Z" />
          <path d="M148 162C148 162 140 157 140 152.5C140 150.2 142 148.6 144.1 148.6C145.7 148.6 147.1 149.6 148 151C148.9 149.6 150.3 148.6 151.9 148.6C154 148.6 156 150.2 156 152.5C156 157 148 162 148 162Z" />
        </g>
      )}
      {styleVariant === 'rose-gold' && (
        <g stroke={t.detail} strokeWidth="2.4" strokeLinecap="round" opacity="0.8">
          <line x1="66" y1="114" x2="66" y2="178" />
          <line x1="82" y1="114" x2="82" y2="178" />
          <line x1="138" y1="114" x2="138" y2="178" />
          <line x1="154" y1="114" x2="154" y2="178" />
        </g>
      )}

      {/* Vertical Ribbon on base */}
      <rect
        x="96"
        y="102"
        width="28"
        height="88"
        fill={t.ribbon}
        stroke="#6D3B47"
        strokeWidth="3"
      />
      <line x1="103" y1="108" x2="103" y2="184" stroke={t.ribbonHighlight} strokeWidth="2.5" strokeLinecap="round" />

      {/* Animated Lid + Bow */}
      <g
        style={{
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: isOpen ? 'translate(-14px, -28px) rotate(-14deg)' : 'translate(0px, 0px) rotate(0deg)',
          transformOrigin: '52px 98px',
        }}
      >
        {/* Lid body */}
        <rect
          x="38"
          y="78"
          width="144"
          height="32"
          rx="11"
          fill={t.lidFill}
          stroke="#6D3B47"
          strokeWidth="3.2"
        />
        {/* Lid center ribbon */}
        <rect
          x="96"
          y="78"
          width="28"
          height="32"
          fill={t.ribbon}
          stroke="#6D3B47"
          strokeWidth="3"
        />
        {/* Left Ribbon Bow Loop */}
        <path
          d="M108 78C90 78 66 64 70 48C74 34 96 42 108 68Z"
          fill={t.ribbon}
          stroke="#6D3B47"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M99 68C88 64 78 57 80 51"
          stroke={t.ribbonHighlight}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Right Ribbon Bow Loop */}
        <path
          d="M112 78C130 78 154 64 150 48C146 34 124 42 112 68Z"
          fill={t.ribbon}
          stroke="#6D3B47"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M121 68C132 64 142 57 140 51"
          stroke={t.ribbonHighlight}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Bow Center Knot */}
        <circle cx="110" cy="74" r="10" fill={t.ribbonHighlight} stroke="#6D3B47" strokeWidth="3" />
      </g>

      {/* Cute kawaii smiling face on the front of the ribbon when closed */}
      <g opacity={isOpen ? 0.55 : 0.95}>
        <circle cx="74" cy="144" r="2.6" fill="#6D3B47" />
        <circle cx="146" cy="144" r="2.6" fill="#6D3B47" />
      </g>
    </svg>
  );
};

interface CartoonTulipSvgProps {
  color: 'pink' | 'white' | 'blush';
  height?: number;
  className?: string;
}

export const CartoonTulipSvg: React.FC<CartoonTulipSvgProps> = ({
  color,
  height = 112,
  className = '',
}) => {
  const petalFill =
    color === 'pink' ? '#F8A9C6' : color === 'white' ? '#FFFDF9' : '#FCD3E2';
  const innerPetalFill =
    color === 'pink' ? '#F28AB1' : color === 'white' ? '#FCECF2' : '#F8B9D0';

  return (
    <svg
      width={Math.round(height * 0.58)}
      height={height}
      viewBox="0 0 68 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Stem */}
      <path
        d="M34 52C34 74 33 96 34 116"
        stroke="#7BA57A"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M34 52C34 74 33 96 34 116"
        stroke="#5E3A43"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Left Leaf */}
      <path
        d="M33 98C17 92 10 76 14 62C22 68 30 79 33 98Z"
        fill="#A8CCA4"
        stroke="#6D3B47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Right Leaf */}
      <path
        d="M35 104C50 96 57 82 54 68C45 73 38 85 35 104Z"
        fill="#96BE93"
        stroke="#6D3B47"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Back Center Petal */}
      <path
        d="M34 10C43 16 48 28 45 44C42 52 26 52 23 44C20 28 25 16 34 10Z"
        fill={innerPetalFill}
        stroke="#6D3B47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Left Front Petal */}
      <path
        d="M17 19C26 20 33 32 34 52C22 54 14 45 14 33C14 26 15 22 17 19Z"
        fill={petalFill}
        stroke="#6D3B47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Right Front Petal */}
      <path
        d="M51 19C42 20 35 32 34 52C46 54 54 45 54 33C54 26 53 22 51 19Z"
        fill={petalFill}
        stroke="#6D3B47"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface CartoonEnvelopeSvgProps {
  isOpen: boolean;
  label: string;
}

export const CartoonEnvelopeSvg: React.FC<CartoonEnvelopeSvgProps> = ({ isOpen, label }) => {
  return (
    <div className="relative mx-auto w-[460px] select-none" style={{ perspective: '1100px' }}>
      {/* Soft shadow beneath envelope */}
      <div className="mx-auto mt-4 h-[290px] w-[440px] relative">
        {/* Back of Envelope */}
        <div className="absolute inset-0 rounded-[24px] bg-[#FCE2EC] border-[2.5px] border-[#6D3B47] shadow-[0_22px_45px_-16px_rgba(216,51,111,0.24)]" />

        {/* Peeking Letter Sheet inside */}
        <div
          className="absolute left-6 right-6 rounded-[18px] bg-[#FFFDFB] border-[2px] border-[#E8BED0] px-7 py-6 text-center transition-all duration-700 ease-out"
          style={{
            top: isOpen ? '-44px' : '24px',
            height: '220px',
            opacity: isOpen ? 1 : 0.85,
            transform: isOpen ? 'translateY(-10px)' : 'translateY(0px)',
          }}
        >
          <p className="font-handwritten text-3xl text-[#C83269]">My Birthday Letter</p>
          <div className="mt-4 space-y-2.5 opacity-60">
            <div className="mx-auto h-2 w-4/5 rounded-full bg-[#F4CADB]" />
            <div className="mx-auto h-2 w-3/4 rounded-full bg-[#F4CADB]" />
            <div className="mx-auto h-2 w-2/3 rounded-full bg-[#F4CADB]" />
          </div>
        </div>

        {/* Left & Right Envelope Side Folds + Bottom Pocket SVG */}
        <svg
          viewBox="0 0 440 290"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Left Side Triangle */}
          <path
            d="M3 16L205 150L3 274V16Z"
            fill="#FFF7FA"
            stroke="#6D3B47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Right Side Triangle */}
          <path
            d="M437 16L235 150L437 274V16Z"
            fill="#FFF7FA"
            stroke="#6D3B47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Bottom Pocket Fold */}
          <path
            d="M6 286C6 286 15 288 26 288H414C425 288 434 286 434 286L236 138C226 130 214 130 204 138L6 286Z"
            fill="#FFEAF2"
            stroke="#6D3B47"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Tiny decorative hearts on bottom corners */}
          <path
            d="M44 258C44 258 36 253 36 248.4C36 246 38 244.4 40.1 244.4C41.7 244.4 43.1 245.4 44 246.9C44.9 245.4 46.3 244.4 47.9 244.4C50 244.4 52 246 52 248.4C52 253 44 258 44 258Z"
            fill="#F492B6"
          />
          <path
            d="M396 258C396 258 388 253 388 248.4C388 246 390 244.4 392.1 244.4C393.7 244.4 395.1 245.4 396 246.9C396.9 245.4 398.3 244.4 399.9 244.4C402 244.4 404 246 404 248.4C404 253 396 258 396 258Z"
            fill="#F492B6"
          />
        </svg>

        {/* Bottom label text on envelope front */}
        <div className="pointer-events-none absolute bottom-6 left-0 right-0 text-center">
          <span className="font-handwritten text-2xl text-[#6D3B47]">{label}</span>
        </div>

        {/* Animated Top Flap with 3D rotation */}
        <div
          className="absolute top-0 left-0 right-0 origin-top transition-transform duration-700 ease-out"
          style={{
            transform: isOpen ? 'rotateX(175deg)' : 'rotateX(0deg)',
            transformStyle: 'preserve-3d',
            zIndex: isOpen ? 1 : 20,
          }}
        >
          <svg viewBox="0 0 440 175" fill="none" className="w-full h-auto" aria-hidden="true">
            <path
              d="M8 6C12 3 18 2 24 2H416C422 2 428 3 432 6L236 154C226 161 214 161 204 154L8 6Z"
              fill="#FCD8E6"
              stroke="#6D3B47"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Heart Wax Seal Button (hides smoothly as flap opens) */}
        <div
          className="pointer-events-none absolute left-1/2 top-[134px] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
          style={{
            opacity: isOpen ? 0 : 1,
            transform: isOpen ? 'translate(-50%, -50%) scale(0.5)' : 'translate(-50%, -50%) scale(1)',
          }}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E14A82] border-[2.5px] border-[#6D3B47] shadow-[0_8px_18px_rgba(216,51,111,0.35)]">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M14 23.5C14 23.5 4.2 17.2 4.2 10.6C4.2 7.4 6.7 5 9.7 5C11.6 5 13.2 6 14 7.6C14.8 6 16.4 5 18.3 5C21.3 5 23.8 7.4 23.8 10.6C23.8 17.2 14 23.5 14 23.5Z"
                fill="#FFF5F8"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
