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

    const newHearts: FloatingHeartBurst[] = Array.from({ length: 12 }, (_, idx) => ({
      id: Date.now() + idx,
      left: `${14 + ((idx * 19) % 74)}%`,
      size: 16 + (idx % 4) * 5,
      delay: `${(idx % 5) * 0.12}s`,
    }));
    setBurstHearts(newHearts);

    window.setTimeout(() => {
      setIsHugging(false);
    }, 1100);
  };

  const extraNote =
    hugCount > 0
      ? giftConfig.hug.extraNotes[(hugCount - 1) % giftConfig.hug.extraNotes.length]
      : null;

  return (
    <section
      id="hug"
      aria-labelledby="hug-heading"
      className="romantic-card relative overflow-hidden rounded-[30px] px-10 py-9"
    >
      <div className="grid grid-cols-12 items-center gap-10">
        {/* Left: Hugging Cartoon Illustration + Rising Hearts */}
        <div className="col-span-6">
          <div className="relative">
            <div
              className="transition-transform duration-500 ease-out"
              style={{
                transform: isHugging ? 'scale(1.045)' : 'scale(1)',
              }}
            >
              <IllustrationFrame
                src={giftConfig.illustrations.virtualHug}
                alt="Fluffy cream teddy bear and adorable white kitten giving each other a warm cozy hug surrounded by pink hearts"
                aspectClassName="aspect-[4/3]"
                fallbackTitle="Big Warm Virtual Hug"
              />
            </div>

            {/* Warm blush glow during hug */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[26px] ring-4 ring-[#F497B8]/50 transition-opacity duration-500"
              style={{ opacity: isHugging ? 1 : 0 }}
            />

            {/* Bursting Rising Hearts */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-8 top-0 overflow-hidden"
            >
              {burstHearts.map((heart) => (
                <div
                  key={heart.id}
                  className="animate-heart-rise absolute bottom-4"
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
        <div className="col-span-6">
          <div className="flex items-center gap-2 text-sm font-medium text-[#B84A73]">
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
            className="font-handwritten mt-2 text-[52px] font-bold leading-[1.08] text-[#4A192C] [text-wrap:balance]"
          >
            {giftConfig.hug.heading}
          </h1>

          <p className="mt-3 text-base font-medium text-[#B84A73]">{giftConfig.hug.subtitle}</p>

          <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.75] text-[#744255]">
            {giftConfig.hug.message}
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={handleSendHug}
              className="inline-flex items-center gap-3 rounded-2xl bg-[#D8336F] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_28px_-10px_rgba(216,51,111,0.52)] transition-transform duration-150 hover:bg-[#BD235B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Heart className={`h-5 w-5 fill-current ${isHugging ? 'scale-125' : ''} transition-transform`} />
              <span>{isHugging ? giftConfig.hug.huggingLabel : giftConfig.hug.buttonLabel}</span>
            </button>

            <div className="mt-5 min-h-[28px]" aria-live="polite">
              {extraNote && (
                <p className="text-sm font-semibold text-[#C53268]">{extraNote}</p>
              )}
            </div>
          </div>

          <p className="font-handwritten mt-6 text-3xl text-[#6D3B47]">
            Happy Birthday, {giftConfig.recipientName} — {giftConfig.senderName}
          </p>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-[#F8DCE7] pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Love Letter</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLockAgain}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-white px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Lock className="h-4 w-4" />
            <span>Lock Surprise Again</span>
          </button>

          <button
            type="button"
            onClick={onReplayJourney}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#D8336F] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Birthday Surprise</span>
          </button>
        </div>
      </div>
    </section>
  );
};
