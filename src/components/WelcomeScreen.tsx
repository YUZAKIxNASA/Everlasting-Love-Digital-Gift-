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
  { x: 84, y: -10 },
  { x: 38, y: 46 },
  { x: -12, y: 50 },
  { x: 102, y: 36 },
  { x: 56, y: -16 },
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

  const yesScale = Math.min(1 + noAttempt * 0.03, 1.1);

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="mx-auto flex min-h-screen w-full max-w-[1160px] items-center justify-center px-6 py-8"
    >
      <div className="romantic-card relative w-full rounded-[32px] px-10 py-9">
        {/* Top subtle utility strip */}
        <div className="mb-7 flex items-center justify-between gap-4 border-b border-[#F8DCE7] pb-4">
          <div className="flex items-center gap-2.5 text-sm text-[#8B566A]">
            <span className="font-semibold text-[#4A192C]">{giftConfig.siteTitle}</span>
            <span aria-hidden="true">·</span>
            <span>For {giftConfig.recipientName}</span>
            {openedViaQr && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#D8336F]">Opened via your QR Invitation</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 rounded-xl border border-[#F2C9D9] bg-[#FFF5F8] px-4 py-2 text-sm font-medium text-[#6B3348] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <QrCode className="h-4 w-4 text-[#D8336F]" />
            <span>QR Entry Card</span>
          </button>
        </div>

        {/* Balanced 2-Column Desktop Hero Split */}
        <div className="grid grid-cols-12 items-center gap-10">
          <div className="col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#B84A73]">{giftConfig.welcome.kicker}</p>
            <h1
              id="welcome-heading"
              className="font-handwritten mt-2.5 text-[48px] font-bold leading-[1.12] text-[#4A192C] [text-wrap:balance]"
            >
              {giftConfig.welcome.heading}
            </h1>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-[#744255]">
              {giftConfig.welcome.message}
            </p>

            {/* Interactive YES & playful NO button stage */}
            <div className="relative mt-7 min-h-[118px]">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={onAccept}
                  style={{
                    transform: `scale(${yesScale})`,
                    transformOrigin: 'left center',
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease',
                  }}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(216,51,111,0.52)] hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] whitespace-nowrap shrink-0 cursor-pointer"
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
                    transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease',
                  }}
                  className="inline-flex items-center justify-center rounded-2xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3.5 text-[15px] font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {giftConfig.welcome.noLabel}
                </button>
              </div>

              {/* Sweet playful pleading message when NO is hovered or clicked */}
              <div className="mt-5 min-h-[26px]" aria-live="polite">
                {sweetMessage ? (
                  <p className="text-sm font-medium text-[#C53268]">{sweetMessage}</p>
                ) : (
                  <p className="text-sm text-[#9E6E80]">
                    Hint: Saying yes opens the secret heart keypad next.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-6">
            <div className="animate-gentle-bounce">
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
