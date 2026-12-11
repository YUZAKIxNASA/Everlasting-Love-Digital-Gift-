import React, { useState } from 'react';
import { ArrowRight, Heart, QrCode } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { IllustrationFrame } from './IllustrationFrame';

interface WelcomeScreenProps {
  openedViaQr: boolean;
  onAccept: () => void;
  onOpenQr: () => void;
}

const NO_OFFSETS = [
  { x: 0, y: 0 },
  { x: 14, y: -5 },
  { x: 6, y: 16 },
  { x: -6, y: 14 },
  { x: 16, y: 12 },
  { x: 10, y: -6 },
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  openedViaQr,
  onAccept,
  onOpenQr,
}) => {
  const [noAttempt, setNoAttempt] = useState(0);

  const dodgeNoButton = () => {
    setNoAttempt((prev) => prev + 1);
  };

  const offset = NO_OFFSETS[noAttempt % NO_OFFSETS.length];
  const sweetMessage =
    noAttempt > 0
      ? giftConfig.welcome.noPlayfulMessages[
          (noAttempt - 1) % giftConfig.welcome.noPlayfulMessages.length
        ]
      : null;

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="mx-auto flex min-h-screen w-full max-w-[960px] items-center justify-center px-3 py-5 sm:px-5 sm:py-7"
    >
      <div className="romantic-card relative w-full overflow-hidden rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7">
        {/* Top subtle utility strip */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F8DCE7] pb-3.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#8B566A]">
            <span className="font-semibold text-[#4A192C]">{giftConfig.siteTitle}</span>
            <span aria-hidden="true">·</span>
            <span>For {giftConfig.recipientName}</span>
            {openedViaQr && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#D8336F]">Opened via QR Invite</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#F2C9D9] bg-[#FFF5F8] px-3 py-1.5 text-xs font-medium text-[#6B3348] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <QrCode className="h-3.5 w-3.5 text-[#D8336F]" />
            <span>QR Card</span>
          </button>
        </div>

        {/* Compact Responsive 2-Column Split */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8">
          <div className="order-2 md:order-1 md:col-span-6">
            <p className="text-xs font-medium text-[#B84A73]">{giftConfig.welcome.kicker}</p>
            <h1
              id="welcome-heading"
              className="font-handwritten mt-1.5 text-[32px] font-bold leading-[1.12] text-[#4A192C] sm:text-[38px] lg:text-[42px] [text-wrap:balance]"
            >
              {giftConfig.welcome.heading}
            </h1>
            <p className="mt-3 max-w-[46ch] text-[13.5px] leading-[1.65] text-[#744255] sm:text-[14.5px]">
              {giftConfig.welcome.message}
            </p>

            {/* Interactive YES & playful NO button stage */}
            <div className="relative mt-5 min-h-[96px]">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onAccept}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(216,51,111,0.52)] transition-colors hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  <span>{giftConfig.welcome.yesLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onMouseEnter={dodgeNoButton}
                  onClick={dodgeNoButton}
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease',
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2.5 text-sm font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {giftConfig.welcome.noLabel}
                </button>
              </div>

              <div className="mt-5 min-h-[24px]" aria-live="polite">
                {sweetMessage ? (
                  <p className="text-xs font-medium leading-relaxed text-[#C53268] sm:text-[13px]">
                    {sweetMessage}
                  </p>
                ) : (
                  <p className="text-xs text-[#9E6E80]">
                    Hint: Saying yes opens the secret heart keypad next.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-6">
            <div className="animate-gentle-bounce mx-auto max-w-[260px] sm:max-w-[340px] md:max-w-[380px]">
              <IllustrationFrame
                src={giftConfig.illustrations.welcomeCatBear}
                alt="Cute cartoon white kitten and cream teddy bear holding a pastel pink heart together"
                aspectClassName="aspect-[4/3]"
                fallbackTitle="A Gift Made With Love"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
