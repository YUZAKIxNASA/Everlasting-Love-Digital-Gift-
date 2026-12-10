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
    <section id="gifts" aria-labelledby="gifts-heading" className="romantic-card rounded-[30px] px-10 py-9">
      {/* Header */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#B84A73]">
            <span>{giftConfig.gifts.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>
              {openedIds.length} of {giftConfig.gifts.boxes.length} gifts unwrapped
            </span>
          </div>
          <h1
            id="gifts-heading"
            className="font-handwritten mt-2 text-[48px] font-bold leading-[1.1] text-[#4A192C]"
          >
            {giftConfig.gifts.heading}
          </h1>
          <p className="mt-2.5 max-w-[64ch] text-[15px] leading-relaxed text-[#744255]">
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
            className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Re-wrap All Boxes</span>
          </button>
        )}
      </div>

      {/* Three Separate Interactive Gift Boxes */}
      <div className="mt-7 grid grid-cols-3 gap-6">
        {giftConfig.gifts.boxes.map((box) => {
          const isOpen = openedIds.includes(box.id);
          const isSelected = activeBoxId === box.id;

          return (
            <button
              key={box.id}
              type="button"
              onClick={() => handleOpenBox(box)}
              aria-expanded={isSelected}
              className={`group flex flex-col items-center rounded-[24px] border px-6 py-5 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] cursor-pointer ${
                isSelected
                  ? 'border-[#D8336F] bg-[#FFF4F8] shadow-[0_14px_30px_-14px_rgba(216,51,111,0.28)]'
                  : 'border-[#F4D0DF] bg-[#FFFDFB] hover:-translate-y-1 hover:border-[#E7A8C3] hover:bg-[#FFF6FA]'
              }`}
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <CartoonGiftBoxSvg
                  styleVariant={box.ribbonStyle}
                  isOpen={isOpen}
                  className="h-36 w-36"
                />
              </div>

              <div className="mt-1.5 flex items-center gap-2 text-xs font-medium text-[#9E6E80]">
                <span>Gift 0{box.boxNumber}</span>
                <span aria-hidden="true">·</span>
                <span className={isOpen ? 'font-semibold text-[#D8336F]' : ''}>
                  {isOpen ? 'Opened' : 'Tap to Unwrap'}
                </span>
              </div>

              <h2 className="mt-1.5 text-lg font-semibold text-[#4A192C]">{box.label}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7C4A5D]">{box.teaser}</p>
            </button>
          );
        })}
      </div>

      {/* Revealed Surprise Stage */}
      <div className="mt-7" aria-live="polite">
        {!activeBox ? (
          <div className="flex items-center justify-center gap-3 rounded-[22px] border border-dashed border-[#EABBD0] bg-[#FFF8FB] px-8 py-7 text-center text-[#7C4A5D]">
            <Gift className="h-5 w-5 text-[#D8336F]" />
            <span className="text-[15px]">
              Choose any of the three gift boxes above to pop open its lid and discover your
              surprise inside.
            </span>
          </div>
        ) : (
          <div className="rounded-[24px] border border-[#F2C9DA] bg-[#FFF8FB] p-7 transition-all duration-300">
            {/* Gift 1: Romantic Date Night Voucher + Cartoon Couple */}
            {activeBox.revealType === 'voucher' && activeBox.voucherDetails && (
              <div className="grid grid-cols-12 items-center gap-10">
                <div className="col-span-7">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B84A73]">
                    <span>Gift 01 Unwrapped</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeBox.revealSubtitle}</span>
                  </div>
                  <h3 className="font-handwritten mt-2 text-5xl font-bold text-[#4A192C]">
                    {activeBox.revealTitle}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#744255]">
                    {activeBox.message}
                  </p>

                  <div className="mt-6 rounded-[20px] border border-dashed border-[#DF89AA] bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-handwritten text-3xl font-bold text-[#D8336F]">
                        {activeBox.voucherDetails.title}
                      </span>
                      <Heart className="h-5 w-5 fill-[#F7A8C4] text-[#D8336F]" />
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#4A192C]">
                      {activeBox.voucherDetails.note}
                    </p>
                    <p className="mt-2 text-xs text-[#9E6E80]">
                      {activeBox.voucherDetails.validFor}
                    </p>
                  </div>
                </div>

                <div className="col-span-5">
                  <IllustrationFrame
                    src={giftConfig.illustrations.coupleRomantic}
                    alt="Cute cartoon romantic couple holding hands under cherry blossoms"
                    aspectClassName="aspect-[4/3]"
                    fallbackTitle="Our Special Evening"
                  />
                </div>
              </div>
            )}

            {/* Gift 2: Transparent PNG Ready Keepsake Photo Frame */}
            {activeBox.revealType === 'keepsake-photo' && activeBox.keepsakePhoto && (
              <div className="grid grid-cols-12 items-center gap-10">
                <div className="col-span-5 flex flex-col items-center">
                  <div className="w-full max-w-[330px] rounded-[22px] border border-[#F0C8D9] bg-white p-4 pb-6 shadow-[0_14px_28px_-14px_rgba(216,51,111,0.2)]">
                    <div
                      className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-[14px] border border-[#F5D6E3] p-4 ${
                        showAlphaGrid ? 'png-transparency-grid' : 'bg-[#FFF5F8]'
                      }`}
                    >
                      <img
                        src={customKeepsakeUrl || activeBox.keepsakePhoto.src}
                        alt={activeBox.keepsakePhoto.caption}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="font-handwritten mt-4 text-center text-2xl text-[#4A192C]">
                      {activeBox.keepsakePhoto.caption}
                    </p>
                  </div>
                </div>

                <div className="col-span-7">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B84A73]">
                    <span>Gift 02 Unwrapped</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeBox.revealSubtitle}</span>
                  </div>
                  <h3 className="font-handwritten mt-2 text-5xl font-bold text-[#4A192C]">
                    {activeBox.revealTitle}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#744255]">
                    {activeBox.message}
                  </p>
                  <p className="mt-3 text-xs text-[#9E6E80]">
                    {activeBox.keepsakePhoto.placeholderHint}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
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
                      className="inline-flex items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ImagePlus className="h-4 w-4" />
                      <span>Preview Your PNG Here</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowAlphaGrid((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-white px-4 py-2.5 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{showAlphaGrid ? 'Hide Alpha Grid' : 'Verify PNG Transparency'}</span>
                    </button>

                    {customKeepsakeUrl && (
                      <button
                        type="button"
                        onClick={resetKeepsake}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-white px-4 py-2.5 text-sm font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] cursor-pointer whitespace-nowrap shrink-0"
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
              <div className="grid grid-cols-12 items-center gap-10">
                <div className="col-span-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B84A73]">
                    <span>Gift 03 Unwrapped</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeBox.revealSubtitle}</span>
                  </div>
                  <h3 className="font-handwritten mt-2 text-5xl font-bold text-[#4A192C]">
                    {activeBox.revealTitle}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#744255]">
                    {activeBox.message}
                  </p>
                </div>

                <div className="col-span-7">
                  <div className="cream-paper rounded-[24px] p-8">
                    <div className="flex items-center justify-between text-xs font-medium text-[#9E6E80]">
                      <span>Birthday Love Note</span>
                      <span className="font-time">
                        Note {reasonIndex + 1} of {activeBox.reasons.length}
                      </span>
                    </div>

                    <p className="font-handwritten mt-5 min-h-[108px] text-[34px] leading-[1.32] text-[#4A192C]">
                      “{activeBox.reasons[reasonIndex]}”
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#F4D6E3] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setReasonIndex(
                            (prev) =>
                              (prev - 1 + activeBox.reasons!.length) % activeBox.reasons!.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-white px-4 py-2 text-sm font-medium text-[#7C4A5D] hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Previous Note</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setReasonIndex((prev) => (prev + 1) % activeBox.reasons!.length)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#D8336F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Next Note</span>
                        <ChevronRight className="h-4 w-4" />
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
      <div className="mt-8 flex items-center justify-between border-t border-[#F8DCE7] pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Birthday Cake</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Photo Gallery</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
