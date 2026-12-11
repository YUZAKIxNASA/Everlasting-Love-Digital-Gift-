import React, { useState } from 'react';
import { ArrowLeft, Heart, Lock, RotateCcw } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { IllustrationFrame } from './IllustrationFrame';

interface VirtualHugSectionProps {
  onBack: () => void;
  onReplayJourney: () => void;
  onLockAgain: () => void;
}

interface FloatingHeartBurst {
  id: number;
  left: string;
  size: number;
  delay: string;
}

export const VirtualHugSection: React.FC<VirtualHugSectionProps> = ({
  onBack,
  onReplayJourney,
  onLockAgain,
}) => {
  const [hugCount, setHugCount] = useState(0);
  const [isHugging, setIsHugging] = useState(false);
  const [burstHearts, setBurstHearts] = useState<FloatingHeartBurst[]>([]);

  const handleSendHug = () => {
    const nextCount = hugCount + 1;
    setHugCount(nextCount);
    setIsHugging(true);

    const newHearts: FloatingHeartBurst[] = Array.from({ length: 10 }, (_, idx) => ({
      id: Date.now() + idx,
      left: `${14 + ((idx * 19) % 72)}%`,
      size: 14 + (idx % 4) * 4,
      delay: `${(idx % 5) * 0.12}s`,
    }));
    setBurstHearts(newHearts);

    window.setTimeout(() => {
      setIsHugging(false);
    }, 1050);
  };

  const extraNote =
    hugCount > 0
      ? giftConfig.hug.extraNotes[(hugCount - 1) % giftConfig.hug.extraNotes.length]
      : null;

  return (
    <section
      id="hug"
      aria-labelledby="hug-heading"
      className="romantic-card relative overflow-hidden rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8">
        {/* Left: Hugging Cartoon Illustration + Rising Hearts */}
        <div className="md:col-span-6">
          <div className="relative mx-auto max-w-[270px] sm:max-w-[340px] md:max-w-[380px]">
            <div
              className="transition-transform duration-500 ease-out"
              style={{
                transform: isHugging ? 'scale(1.035)' : 'scale(1)',
              }}
            >
              <IllustrationFrame
                src={giftConfig.illustrations.virtualHug}
                alt="Fluffy cream teddy bear and adorable white kitten giving each other a warm cozy hug surrounded by pink hearts"
                aspectClassName="aspect-[4/3]"
                fallbackTitle="Big Warm Virtual Hug"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[24px] ring-4 ring-[#F497B8]/50 transition-opacity duration-500"
              style={{ opacity: isHugging ? 1 : 0 }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-6 top-0 overflow-hidden"
            >
              {burstHearts.map((heart) => (
                <div
                  key={heart.id}
                  className="animate-heart-rise absolute bottom-3"
                  style={{ left: heart.left, animationDelay: heart.delay }}
                >
                  <svg width={heart.size} height={heart.size} viewBox="0 0 28 28" fill="none">
                    <path
                      d="M14 24.2C14 24.2 3.5 17.5 3.5 10.3C3.5 6.8 6.2 4.2 9.4 4.2C11.5 4.2 13.2 5.3 14 7C14.8 5.3 16.5 4.2 18.6 4.2C21.8 4.2 24.5 6.8 24.5 10.3C24.5 17.5 14 24.2 14 24.2Z"
                      fill="#EC5B8E"
                      stroke="#6D3B47"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Personalized Hug Message & Interactive Trigger */}
        <div className="md:col-span-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#B84A73]">
            <span>{giftConfig.hug.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>
              {hugCount === 0
                ? 'Waiting for your squeeze'
                : `${hugCount} ${hugCount === 1 ? 'hug' : 'hugs'} delivered`}
            </span>
          </div>

          <h1
            id="hug-heading"
            className="font-handwritten mt-1.5 text-[34px] font-bold leading-[1.08] text-[#4A192C] sm:text-[40px] lg:text-[44px] [text-wrap:balance]"
          >
            {giftConfig.hug.heading}
          </h1>

          <p className="mt-2 text-sm font-medium text-[#B84A73] sm:text-[15px]">
            {giftConfig.hug.subtitle}
          </p>

          <p className="mt-3 max-w-[48ch] text-[13.5px] leading-[1.68] text-[#744255] sm:text-[14.5px]">
            {giftConfig.hug.message}
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleSendHug}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(216,51,111,0.52)] transition-colors hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>{isHugging ? giftConfig.hug.huggingLabel : giftConfig.hug.buttonLabel}</span>
            </button>

            <div className="mt-3.5 min-h-[24px]" aria-live="polite">
              {extraNote && (
                <p className="text-xs sm:text-[13px] font-semibold text-[#C53268]">{extraNote}</p>
              )}
            </div>
          </div>

          <p className="font-handwritten mt-4 text-2xl text-[#6D3B47]">
            Happy Birthday, {giftConfig.recipientName} — {giftConfig.senderName}
          </p>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F8DCE7] pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2 text-xs sm:text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Letter</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onLockAgain}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Lock Again</span>
          </button>

          <button
            type="button"
            onClick={onReplayJourney}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#D8336F] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Surprise</span>
          </button>
        </div>
      </div>
    </section>
  );
};
