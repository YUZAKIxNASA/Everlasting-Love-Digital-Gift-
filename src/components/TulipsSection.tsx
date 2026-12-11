import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Flower2, RotateCcw } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { CartoonTulipSvg } from './CartoonArtwork';
import { IllustrationFrame } from './IllustrationFrame';

interface TulipsSectionProps {
  onBack: () => void;
  onNext: () => void;
}

interface BloomedTulip {
  id: number;
  color: 'pink' | 'white' | 'blush';
  height: number;
  delay: string;
}

const INITIAL_TULIPS: BloomedTulip[] = [
  { id: 1, color: 'pink', height: 84, delay: '0s' },
  { id: 2, color: 'white', height: 76, delay: '0.6s' },
  { id: 3, color: 'blush', height: 88, delay: '1.2s' },
  { id: 4, color: 'pink', height: 80, delay: '0.3s' },
  { id: 5, color: 'white', height: 86, delay: '1.5s' },
  { id: 6, color: 'blush', height: 78, delay: '0.9s' },
  { id: 7, color: 'pink', height: 82, delay: '1.8s' },
];

const FLOATING_PETALS = [
  { id: 1, left: '8%', delay: '0s', duration: '9.5s', fill: '#F9B4CD' },
  { id: 2, left: '24%', delay: '2.1s', duration: '11s', fill: '#FFFFFF' },
  { id: 3, left: '44%', delay: '1.2s', duration: '8.8s', fill: '#FAD0DF' },
  { id: 4, left: '66%', delay: '3.4s', duration: '10.4s', fill: '#F9B4CD' },
  { id: 5, left: '84%', delay: '0.8s', duration: '9.2s', fill: '#FFFFFF' },
];

export const TulipsSection: React.FC<TulipsSectionProps> = ({ onBack, onNext }) => {
  const [gardenTulips, setGardenTulips] = useState<BloomedTulip[]>(INITIAL_TULIPS);

  const handlePlantTulip = () => {
    if (gardenTulips.length >= 14) return;
    const palette: Array<'pink' | 'white' | 'blush'> = ['pink', 'white', 'blush'];
    const nextId = gardenTulips.length + 1;
    setGardenTulips((prev) => [
      ...prev,
      {
        id: nextId,
        color: palette[nextId % palette.length],
        height: 74 + ((nextId * 7) % 18),
        delay: `${(nextId % 5) * 0.4}s`,
      },
    ]);
  };

  return (
    <section
      id="tulips"
      aria-labelledby="tulips-heading"
      className="romantic-card relative overflow-hidden rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7"
    >
      {/* Drifting Cartoon Tulip Petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {FLOATING_PETALS.map((petal) => (
          <div
            key={petal.id}
            className="animate-petal-fall absolute -top-8"
            style={
              {
                left: petal.left,
                animationDelay: petal.delay,
                '--petal-duration': petal.duration,
              } as React.CSSProperties
            }
          >
            <svg width="20" height="24" viewBox="0 0 24 28" fill="none">
              <path
                d="M12 2C18 6 21 14 18 22C16 26 8 26 6 22C3 14 6 6 12 2Z"
                fill={petal.fill}
                stroke="#CE7D9B"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Main Content Split */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8">
        <div className="md:col-span-6">
          <div className="animate-gentle-sway mx-auto max-w-[270px] sm:max-w-[340px] md:max-w-[380px]">
            <IllustrationFrame
              src={giftConfig.illustrations.tulipsBouquet}
              alt="Hand-tied bouquet of pastel pink and creamy white cartoon tulips with a satin rose ribbon"
              aspectClassName="aspect-[4/3]"
              fallbackTitle="Pink & White Tulips"
            />
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#B84A73]">
            <span>{giftConfig.tulips.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>Pink & White Blooms</span>
          </div>

          <h1
            id="tulips-heading"
            className="font-handwritten mt-1.5 text-[32px] font-bold leading-[1.1] text-[#4A192C] sm:text-[38px] lg:text-[42px] [text-wrap:balance]"
          >
            {giftConfig.tulips.heading}
          </h1>

          <p className="mt-2 text-sm font-medium text-[#B84A73] sm:text-[15px]">
            {giftConfig.tulips.subtitle}
          </p>

          <div className="mt-3 space-y-2.5 text-[13.5px] leading-[1.68] text-[#744255] sm:text-[14.5px]">
            {giftConfig.tulips.messages.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePlantTulip}
              disabled={gardenTulips.length >= 14}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#BD235B] disabled:opacity-55 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Flower2 className="h-4 w-4" />
              <span>
                {gardenTulips.length >= 14 ? 'Garden in Full Bloom' : 'Plant Another Tulip'}
              </span>
            </button>

            {gardenTulips.length > INITIAL_TULIPS.length && (
              <button
                type="button"
                onClick={() => setGardenTulips(INITIAL_TULIPS)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Blooming Tulip Meadow */}
      <div className="relative z-10 mt-6 rounded-[18px] border border-[#F5D3E1] bg-gradient-to-b from-[#FFF8FB] to-[#FCEBF2] px-4 pt-4 pb-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#8F5B6F]">
          <span>{giftConfig.tulips.gardenHint}</span>
          <span className="font-time font-medium text-[#B84A73]">
            {gardenTulips.length} tulips blooming
          </span>
        </div>

        <div className="mt-3 flex min-h-[92px] flex-wrap items-end justify-center gap-1.5 sm:gap-2.5">
          {gardenTulips.map((tulip) => (
            <div
              key={tulip.id}
              className="animate-gentle-sway origin-bottom transition-transform duration-300 hover:scale-110"
              style={{ animationDelay: tulip.delay }}
            >
              <CartoonTulipSvg color={tulip.color} height={tulip.height} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F8DCE7] pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2 text-xs sm:text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Gallery</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Music Box</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
