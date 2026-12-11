import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  ImagePlus,
  RotateCcw,
} from 'lucide-react';
import { giftConfig, type GiftBoxItem } from '../config/giftConfig';
import { CartoonGiftBoxSvg } from './CartoonArtwork';
import { IllustrationFrame } from './IllustrationFrame';

interface GiftBoxesSectionProps {
  onBack: () => void;
  onNext: () => void;
}

export const GiftBoxesSection: React.FC<GiftBoxesSectionProps> = ({ onBack, onNext }) => {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [activeBoxId, setActiveBoxId] = useState<string | null>(null);
  const [reasonIndex, setReasonIndex] = useState(0);
  const [customKeepsakeUrl, setCustomKeepsakeUrl] = useState<string | null>(null);
  const [showAlphaGrid, setShowAlphaGrid] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleOpenBox = (box: GiftBoxItem) => {
    if (!openedIds.includes(box.id)) {
      setOpenedIds((prev) => [...prev, box.id]);
    }
    setActiveBoxId(box.id);
  };

  const activeBox = giftConfig.gifts.boxes.find((b) => b.id === activeBoxId) || null;

  const handleKeepsakeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customKeepsakeUrl) URL.revokeObjectURL(customKeepsakeUrl);
    setCustomKeepsakeUrl(URL.createObjectURL(file));
  };

  const resetKeepsake = () => {
    if (customKeepsakeUrl) URL.revokeObjectURL(customKeepsakeUrl);
    setCustomKeepsakeUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section
      id="gifts"
      aria-labelledby="gifts-heading"
      className="romantic-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#B84A73]">
            <span>{giftConfig.gifts.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>
              {openedIds.length} of {giftConfig.gifts.boxes.length} unwrapped
            </span>
          </div>
          <h1
            id="gifts-heading"
            className="font-handwritten mt-1.5 text-[32px] font-bold leading-[1.1] text-[#4A192C] sm:text-[38px] lg:text-[42px]"
          >
            {giftConfig.gifts.heading}
          </h1>
          <p className="mt-2 max-w-[60ch] text-[13.5px] leading-relaxed text-[#744255] sm:text-[14.5px]">
            {giftConfig.gifts.subtitle}
          </p>
        </div>

        {openedIds.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setOpenedIds([]);
              setActiveBoxId(null);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-3.5 py-2 text-xs font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0 sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Re-wrap All</span>
          </button>
        )}
      </div>

      {/* Three Separate Interactive Gift Boxes */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {giftConfig.gifts.boxes.map((box) => {
          const isOpen = openedIds.includes(box.id);
          const isSelected = activeBoxId === box.id;

          return (
            <button
              key={box.id}
              type="button"
              onClick={() => handleOpenBox(box)}
              aria-expanded={isSelected}
              className={`group flex flex-col items-center rounded-[20px] border px-4 py-4 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] cursor-pointer ${
                isSelected
                  ? 'border-[#D8336F] bg-[#FFF4F8] shadow-[0_12px_24px_-12px_rgba(216,51,111,0.28)]'
                  : 'border-[#F4D0DF] bg-[#FFFDFB] hover:-translate-y-1 hover:border-[#E7A8C3] hover:bg-[#FFF6FA]'
              }`}
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <CartoonGiftBoxSvg
                  styleVariant={box.ribbonStyle}
                  isOpen={isOpen}
                  className="h-24 w-24 sm:h-28 sm:w-28"
                />
              </div>

              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-[#9E6E80]">
                <span>Gift 0{box.boxNumber}</span>
                <span aria-hidden="true">·</span>
                <span className={isOpen ? 'font-semibold text-[#D8336F]' : ''}>
                  {isOpen ? 'Opened' : 'Tap to Unwrap'}
                </span>
              </div>

              <h2 className="mt-1 text-sm sm:text-[15px] font-semibold text-[#4A192C]">
                {box.label}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#7C4A5D]">{box.teaser}</p>
            </button>
          );
        })}
      </div>

      {/* Revealed Surprise Stage */}
      <div className="mt-5" aria-live="polite">
        {!activeBox ? (
          <div className="flex items-center justify-center gap-2.5 rounded-[18px] border border-dashed border-[#EABBD0] bg-[#FFF8FB] px-4 py-5 text-center text-xs sm:text-sm text-[#7C4A5D]">
            <Gift className="h-4 w-4 shrink-0 text-[#D8336F]" />
            <span>
              Choose any of the three gift boxes above to pop open its lid and reveal your surprise.
            </span>
          </div>
        ) : (
          <div className="rounded-[20px] border border-[#F2C9DA] bg-[#FFF8FB] p-4 sm:p-6 transition-all duration-300">
            {/* Gift 1: Romantic Date Night Voucher + Cartoon Couple */}
            {activeBox.revealType === 'voucher' && activeBox.voucherDetails && (
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 lg:gap-7">
                <div className="order-2 md:order-1 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#B84A73]">
                    <span>Gift 01 Unwrapped</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeBox.revealSubtitle}</span>
                  </div>
                  <h3 className="font-handwritten mt-1.5 text-3xl sm:text-4xl font-bold text-[#4A192C]">
                    {activeBox.revealTitle}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#744255]">
                    {activeBox.message}
                  </p>

                  <div className="mt-4 rounded-[16px] border border-dashed border-[#DF89AA] bg-white p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-handwritten text-2xl font-bold text-[#D8336F]">
                        {activeBox.voucherDetails.title}
                      </span>
                      <Heart className="h-4 w-4 shrink-0 fill-[#F7A8C4] text-[#D8336F]" />
                    </div>
                    <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#4A192C]">
                      {activeBox.voucherDetails.note}
                    </p>
                    <p className="mt-1 text-[11px] text-[#9E6E80]">
                      {activeBox.voucherDetails.validFor}
                    </p>
                  </div>
                </div>

                <div className="order-1 md:order-2 md:col-span-5">
                  <div className="mx-auto max-w-[260px] md:max-w-none">
                    <IllustrationFrame
                      src={giftConfig.illustrations.coupleRomantic}
                      alt="Cute cartoon romantic couple holding hands under cherry blossoms"
                      aspectClassName="aspect-[4/3]"
                      fallbackTitle="Our Special Evening"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Gift 2: Transparent PNG Ready Keepsake Photo Frame */}
            {activeBox.revealType === 'keepsake-photo' && activeBox.keepsakePhoto && (
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 lg:gap-7">
                <div className="flex flex-col items-center md:col-span-5">
                  <div className="w-full max-w-[240px] rounded-[18px] border border-[#F0C8D9] bg-white p-3 pb-4 shadow-[0_12px_24px_-12px_rgba(216,51,111,0.2)]">
                    <div
                      className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-[12px] border border-[#F5D6E3] ${
                        showAlphaGrid || customKeepsakeUrl
                          ? `p-3 ${showAlphaGrid ? 'png-transparency-grid' : 'bg-[#FFF5F8]'}`
                          : 'bg-[#FFF5F8]'
                      }`}
                    >
                      <img
                        src={customKeepsakeUrl || activeBox.keepsakePhoto.src}
                        alt={activeBox.keepsakePhoto.caption}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full ${
                          showAlphaGrid || customKeepsakeUrl
                            ? 'object-contain'
                            : 'object-cover object-top'
                        }`}
                      />
                    </div>
                    <p className="font-handwritten mt-2.5 text-center text-xl text-[#4A192C]">
                      {activeBox.keepsakePhoto.caption}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#B84A73]">
                    <span>Gift 02 Unwrapped</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeBox.revealSubtitle}</span>
                  </div>
                  <h3 className="font-handwritten mt-1.5 text-3xl sm:text-4xl font-bold text-[#4A192C]">
                    {activeBox.revealTitle}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#744255]">
                    {activeBox.message}
                  </p>
                  <p className="mt-2 text-[11.5px] break-all text-[#9E6E80]">
                    {activeBox.keepsakePhoto.placeholderHint}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/webp"
                      onChange={handleKeepsakeUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#D8336F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>Preview PNG</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowAlphaGrid((prev) => !prev)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-white px-3.5 py-2 text-xs font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{showAlphaGrid ? 'Hide Alpha Grid' : 'Alpha Grid'}</span>
                    </button>

                    {customKeepsakeUrl && (
                      <button
                        type="button"
                        onClick={resetKeepsake}
                        className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-[#EDB8CE] bg-white px-3 py-2 text-xs font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Gift 3: Interactive Reasons I Adore You Card Deck */}
            {activeBox.revealType === 'reasons-deck' && activeBox.reasons && (
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 lg:gap-7">
                <div className="md:col-span-5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#B84A73]">
                    <span>Gift 03 Unwrapped</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeBox.revealSubtitle}</span>
                  </div>
                  <h3 className="font-handwritten mt-1.5 text-3xl sm:text-4xl font-bold text-[#4A192C]">
                    {activeBox.revealTitle}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#744255]">
                    {activeBox.message}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <div className="cream-paper rounded-[20px] p-5 sm:p-6">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#9E6E80]">
                      <span>Birthday Love Note</span>
                      <span className="font-time">
                        Note {reasonIndex + 1} of {activeBox.reasons.length}
                      </span>
                    </div>

                    <p className="font-handwritten mt-3.5 min-h-[84px] text-[24px] sm:text-[28px] leading-[1.3] text-[#4A192C]">
                      “{activeBox.reasons[reasonIndex]}”
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4D6E3] pt-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          setReasonIndex(
                            (prev) =>
                              (prev - 1 + activeBox.reasons!.length) % activeBox.reasons!.length
                          )
                        }
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#EDB8CE] bg-white px-3.5 py-2 text-xs font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setReasonIndex((prev) => (prev + 1) % activeBox.reasons!.length)
                        }
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-[#D8336F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Next Note</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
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
          <span>Back: Birthday</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Photo Gallery</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
