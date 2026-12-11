import React, { useState } from 'react';
import { motion } from 'motion/react';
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
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="romantic-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#B84A73]">
            <span>{giftConfig.letter.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>For {giftConfig.recipientName}</span>
          </div>
          <h1
            id="letter-heading"
            className="font-handwritten mt-1.5 text-[32px] font-bold leading-[1.1] text-[#4A192C] sm:text-[38px] lg:text-[42px]"
          >
            {giftConfig.letter.heading}
          </h1>
          <p className="mt-2 max-w-[58ch] text-[13.5px] leading-relaxed text-[#744255] sm:text-[14.5px]">
            {giftConfig.letter.subtitle}
          </p>
        </div>

        {letterRevealed && (
          <button
            type="button"
            onClick={handleFoldBack}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-3.5 py-2 text-xs font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0 sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Fold Back</span>
          </button>
        )}
      </div>

      {/* Interactive Envelope OR Unfolded Stationery Letter */}
      <div className="mt-6 min-h-[300px] sm:min-h-[340px] flex flex-col items-center justify-center">
        {!letterRevealed ? (
          <div className="flex w-full flex-col items-center">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              aria-label="Open romantic birthday envelope"
              className="group w-full max-w-[360px] rounded-[24px] p-2 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8336F] cursor-pointer"
            >
              <CartoonEnvelopeSvg
                isOpen={envelopeOpen}
                label={giftConfig.letter.envelopeLabel}
              />
            </button>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
            >
              <MailOpen className="h-4 w-4" />
              <span>{envelopeOpen ? 'Opening Letter...' : 'Break Seal & Open'}</span>
            </button>
          </div>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="cream-paper w-full max-w-[660px] rounded-[22px] px-5 py-6 sm:px-9 sm:py-8"
          >
            <div className="flex items-center justify-between border-b border-[#F2D6E2] pb-3.5">
              <span className="font-handwritten text-2xl sm:text-3xl font-bold text-[#C83269]">
                {giftConfig.letter.salutation}
              </span>
              <Heart className="h-5 w-5 shrink-0 fill-[#F7A8C4] text-[#D8336F]" />
            </div>

            <div className="mt-5 space-y-3.5 text-[13.5px] sm:text-[14.5px] leading-[1.78] text-[#562537]">
              {giftConfig.letter.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-[#F2D6E2] pt-4">
              <p className="text-xs font-medium text-[#8B566A]">{giftConfig.letter.closing}</p>
              <p className="font-handwritten mt-1 text-3xl font-bold text-[#4A192C]">
                {giftConfig.letter.signature}
              </p>
              <p className="mt-2.5 text-xs italic text-[#9E6E80]">{giftConfig.letter.postscript}</p>
            </div>
          </motion.article>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F8DCE7] pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2 text-xs sm:text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Music</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Final: Virtual Hug</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
