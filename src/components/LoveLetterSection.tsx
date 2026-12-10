import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, MailOpen, RotateCcw } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { CartoonEnvelopeSvg } from './CartoonArtwork';

interface LoveLetterSectionProps {
  onBack: () => void;
  onNext: () => void;
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({ onBack, onNext }) => {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);

  const handleOpenEnvelope = () => {
    if (envelopeOpen) {
      setLetterRevealed(true);
      return;
    }
    setEnvelopeOpen(true);
    window.setTimeout(() => {
      setLetterRevealed(true);
    }, 520);
  };

  const handleFoldBack = () => {
    setLetterRevealed(false);
    window.setTimeout(() => {
      setEnvelopeOpen(false);
    }, 220);
  };

  return (
    <section aria-labelledby="letter-heading" className="romantic-card rounded-[34px] p-12">
      {/* Header */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#B84A73]">
            <span>{giftConfig.letter.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>For {giftConfig.recipientName}</span>
          </div>
          <h1
            id="letter-heading"
            className="font-handwritten mt-2 text-[56px] font-bold leading-[1.1] text-[#4A192C]"
          >
            {giftConfig.letter.heading}
          </h1>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#744255]">
            {giftConfig.letter.subtitle}
          </p>
        </div>

        {letterRevealed && (
          <button
            type="button"
            onClick={handleFoldBack}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2.5 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Fold Back Into Envelope</span>
          </button>
        )}
      </div>

      {/* Interactive Envelope OR Unfolded Stationery Letter */}
      <div className="mt-10 min-h-[440px] flex flex-col items-center justify-center">
        {!letterRevealed ? (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              aria-label="Open romantic birthday envelope"
              className="group rounded-[30px] p-4 transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8336F] cursor-pointer"
            >
              <CartoonEnvelopeSvg
                isOpen={envelopeOpen}
                label={giftConfig.letter.envelopeLabel}
              />
            </button>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="mt-6 inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
            >
              <MailOpen className="h-5 w-5" />
              <span>{envelopeOpen ? 'Opening Letter...' : 'Break the Heart Seal & Open'}</span>
            </button>
          </div>
        ) : (
          <article className="cream-paper w-full max-w-[780px] rounded-[28px] px-14 py-12 transition-all duration-500">
            <div className="flex items-center justify-between border-b border-[#F2D6E2] pb-5">
              <span className="font-handwritten text-4xl font-bold text-[#C83269]">
                {giftConfig.letter.salutation}
              </span>
              <Heart className="h-6 w-6 fill-[#F7A8C4] text-[#D8336F]" />
            </div>

            <div className="mt-7 space-y-5 text-[16px] leading-[1.9] text-[#562537]">
              {giftConfig.letter.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 border-t border-[#F2D6E2] pt-6">
              <p className="text-sm font-medium text-[#8B566A]">{giftConfig.letter.closing}</p>
              <p className="font-handwritten mt-1 text-4xl font-bold text-[#4A192C]">
                {giftConfig.letter.signature}
              </p>
              <p className="mt-4 text-sm italic text-[#9E6E80]">{giftConfig.letter.postscript}</p>
            </div>
          </article>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="mt-10 flex items-center justify-between border-t border-[#F8DCE7] pt-7">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Music Box</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Final Surprise: Virtual Hug</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
