import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Flame, Sparkles, Wind } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { IllustrationFrame } from './IllustrationFrame';

interface BirthdaySectionProps {
  onBack: () => void;
  onNext: () => void;
}

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  delay: string;
  duration: string;
  driftX: string;
  shape: 'rect' | 'heart' | 'circle';
}

const CONFETTI_COLORS = ['#E85D90', '#F8A9C6', '#FDE29B', '#F48FB1', '#FFFFFF', '#E298B4'];

export const BirthdaySection: React.FC<BirthdaySectionProps> = ({ onBack, onNext }) => {
  const [confettiKey, setConfettiKey] = useState(1);
  const [candlesBlown, setCandlesBlown] = useState(false);

  const confettiPieces = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: 34 }, (_, idx) => ({
      id: idx,
      left: `${3 + ((idx * 29) % 94)}%`,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      delay: `${((idx * 17) % 14) * 0.12}s`,
      duration: `${2.7 + ((idx * 7) % 5) * 0.25}s`,
      driftX: `${((idx % 2 === 0 ? 1 : -1) * (18 + (idx % 4) * 16))}px`,
      shape: idx % 3 === 0 ? 'heart' : idx % 3 === 1 ? 'rect' : 'circle',
    }));
  }, []);

  const handleToggleCandles = () => {
    const nextState = !candlesBlown;
    setCandlesBlown(nextState);
    if (nextState) {
      setConfettiKey((prev) => prev + 1);
    }
  };

  return (
    <section
      id="birthday"
      aria-labelledby="birthday-heading"
      className="romantic-card relative overflow-hidden rounded-[30px] px-10 py-9"
    >
      {/* Celebratory Confetti Overlay */}
      <div
        key={confettiKey}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[560px] overflow-hidden"
      >
        {confettiPieces.map((piece) => (
          <div
            key={piece.id}
            className="animate-confetti-drop absolute -top-4"
            style={
              {
                left: piece.left,
                animationDelay: piece.delay,
                '--confetti-duration': piece.duration,
                '--confetti-x': piece.driftX,
              } as React.CSSProperties
            }
          >
            {piece.shape === 'heart' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill={piece.color}>
                <path d="M12 21C12 21 3 15 3 8.8C3 5.8 5.3 3.6 8.1 3.6C9.9 3.6 11.4 4.5 12 6C12.6 4.5 14.1 3.6 15.9 3.6C18.7 3.6 21 5.8 21 8.8C21 15 12 21 12 21Z" />
              </svg>
            ) : piece.shape === 'circle' ? (
              <span
                className="block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: piece.color }}
              />
            ) : (
              <span
                className="block h-3 w-2 rounded-xs"
                style={{ backgroundColor: piece.color }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Main 2-Column Celebration Split */}
      <div className="relative z-10 grid grid-cols-12 items-center gap-10">
        <div className="col-span-6">
          <div className="flex items-center gap-2 text-sm font-medium text-[#B84A73]">
            <span>{giftConfig.birthday.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{giftConfig.occasionDate}</span>
          </div>

          <h1
            id="birthday-heading"
            className="font-handwritten mt-2.5 text-[54px] font-bold leading-[1.08] text-[#4A192C] [text-wrap:balance]"
          >
            {giftConfig.birthday.heading} {giftConfig.recipientName}!
          </h1>

          <p className="mt-3 text-base font-medium text-[#B84A73]">{giftConfig.birthday.subtitle}</p>

          <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.72] text-[#744255]">
            {giftConfig.birthday.message}
          </p>

          {/* Interactive Make-a-Wish Candle Action */}
          <div className="mt-6 rounded-[20px] border border-[#F5D3E1] bg-[#FFF8FB] p-5">
            <p className="text-sm font-medium text-[#4A192C]" aria-live="polite">
              {candlesBlown
                ? giftConfig.birthday.candleBlownMessage
                : giftConfig.birthday.candlePrompt}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleCandles}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] cursor-pointer whitespace-nowrap shrink-0"
              >
                {candlesBlown ? (
                  <>
                    <Flame className="h-4 w-4" />
                    <span>Relight Candles</span>
                  </>
                ) : (
                  <>
                    <Wind className="h-4 w-4" />
                    <span>Blow Out the Candles</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setConfettiKey((prev) => prev + 1)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-white px-4 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4 text-[#D8336F]" />
                <span>Replay Confetti</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Cartoon Birthday Cake with interactive gentle glow */}
        <div className="col-span-6">
          <div className="relative">
            <div className="animate-gentle-bounce">
              <IllustrationFrame
                src={giftConfig.illustrations.birthdayCake}
                alt="Adorable cartoon strawberry birthday cake with five candles and a tiny kitten wearing a party hat"
                aspectClassName="aspect-[4/3]"
                fallbackTitle="Happy Birthday Cake"
              />
            </div>

            {/* Soft warm glow over candles that fades out when blown */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[22%] h-24 w-44 -translate-x-1/2 rounded-full bg-[#FFE28A]/35 blur-2xl transition-opacity duration-500"
              style={{ opacity: candlesBlown ? 0 : 0.9 }}
            />

            <p className="mt-4 text-center text-sm text-[#8F5B6F]">
              {candlesBlown
                ? 'Candles gently blown out — birthday wish made'
                : 'Five glowing candles waiting for your birthday wish'}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Section Navigation */}
      <div className="mt-8 flex items-center justify-between border-t border-[#F8DCE7] pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Welcome</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Open Your 3 Gifts</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
