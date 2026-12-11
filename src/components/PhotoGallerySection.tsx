import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Grid2x2,
  ImagePlus,
  RotateCcw,
  X,
} from 'lucide-react';
import { giftConfig, type GalleryPhotoItem } from '../config/giftConfig';

interface PhotoGallerySectionProps {
  onBack: () => void;
  onNext: () => void;
}

export const PhotoGallerySection: React.FC<PhotoGallerySectionProps> = ({ onBack, onNext }) => {
  const [showAlphaGrid, setShowAlphaGrid] = useState(false);
  const [customPreviews, setCustomPreviews] = useState<Record<string, string>>({});
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhotoItem | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto]);

  const handleFileChange = (photoId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const nextUrl = URL.createObjectURL(file);
    setCustomPreviews((prev) => {
      if (prev[photoId]) URL.revokeObjectURL(prev[photoId]);
      return { ...prev, [photoId]: nextUrl };
    });
  };

  const handleResetPhoto = (photoId: string) => {
    setCustomPreviews((prev) => {
      if (prev[photoId]) URL.revokeObjectURL(prev[photoId]);
      const updated = { ...prev };
      delete updated[photoId];
      return updated;
    });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="romantic-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#B84A73]">
            <span>{giftConfig.gallery.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>Transparent PNG Ready</span>
          </div>
          <h1
            id="gallery-heading"
            className="font-handwritten mt-1.5 text-[32px] font-bold leading-[1.1] text-[#4A192C] sm:text-[38px] lg:text-[42px]"
          >
            {giftConfig.gallery.heading}
          </h1>
          <p className="mt-2 max-w-[60ch] text-[13.5px] leading-relaxed text-[#744255] sm:text-[14.5px]">
            {giftConfig.gallery.subtitle}
          </p>
        </div>

        {/* Interactive Backdrop Toggle for Transparent PNG Inspection */}
        <div className="flex items-center gap-1 self-start rounded-xl border border-[#F0C8D9] bg-[#FFF5F8] p-1 shrink-0 sm:self-auto">
          <button
            type="button"
            onClick={() => setShowAlphaGrid(false)}
            className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !showAlphaGrid
                ? 'bg-white text-[#4A192C] shadow-xs'
                : 'text-[#8B566A] hover:text-[#4A192C]'
            }`}
          >
            Soft Pink
          </button>
          <button
            type="button"
            onClick={() => setShowAlphaGrid(true)}
            className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showAlphaGrid
                ? 'bg-white text-[#4A192C] shadow-xs'
                : 'text-[#8B566A] hover:text-[#4A192C]'
            }`}
          >
            <Grid2x2 className="h-3.5 w-3.5 text-[#D8336F]" />
            <span>Alpha Grid</span>
          </button>
        </div>
      </div>

      {/* Responsive Compact Polaroid Wall */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {giftConfig.gallery.photos.map((photo) => {
          const previewSrc = customPreviews[photo.id];
          const displaySrc = previewSrc || photo.src;

          return (
            <article
              key={photo.id}
              style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
              className="group relative rounded-[16px] border border-[#F2CEDE] bg-white p-3 pb-4 shadow-[0_12px_24px_-14px_rgba(216,51,111,0.2)] transition-transform duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1"
            >
              {/* Pastel Washi Tape Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-xs bg-[#FBD4E4]/80 border border-[#F2B7CF]/60"
              />

              {/* Polaroid Transparent-PNG Frame Container */}
              <div
                className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[10px] border border-[#F6D7E5] p-3.5 ${
                  showAlphaGrid ? 'png-transparency-grid' : 'bg-[#FFF6FA]'
                }`}
              >
                <img
                  src={displaySrc}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />

                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={`Inspect ${photo.title} in full view`}
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2C9DA] bg-white/95 text-[#7C4A5D] opacity-90 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#FCE4EE] hover:text-[#4A192C] focus-visible:opacity-100 cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Polaroid Handwritten Caption + Slot Info */}
              <div className="mt-3 px-0.5">
                <div className="flex items-center justify-between text-[11px] text-[#9E6E80]">
                  <span>Frame {photo.slotNumber}</span>
                  <span>{previewSrc ? 'Local PNG' : photo.dateLabel}</span>
                </div>
                <h2 className="font-handwritten mt-0.5 text-[22px] leading-tight text-[#4A192C]">
                  {photo.title}
                </h2>
                <p className="mt-0.5 text-[11.5px] text-[#8B566A]">{photo.caption}</p>

                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#F9E3EC] pt-2.5">
                  <label className="inline-flex min-h-[32px] items-center gap-1.5 text-[11.5px] font-semibold text-[#C83269] transition-colors hover:text-[#9E1C4D] cursor-pointer">
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Preview PNG</span>
                    <input
                      type="file"
                      accept="image/png,image/webp"
                      onChange={(e) => handleFileChange(photo.id, e)}
                      className="hidden"
                    />
                  </label>

                  {previewSrc ? (
                    <button
                      type="button"
                      onClick={() => handleResetPhoto(photo.id)}
                      className="inline-flex min-h-[32px] items-center gap-1 text-[11.5px] font-medium text-[#8B566A] hover:text-[#4A192C] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  ) : (
                    <span className="font-time text-[10.5px] text-[#AD7D8E]">
                      photo-{photo.slotNumber}.png
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Helpful Asset Directory Note */}
      <div className="mt-6 rounded-[16px] border border-[#F5D6E3] bg-[#FFF8FB] px-4 py-3 text-xs leading-relaxed text-[#744255]">
        <span className="font-semibold text-[#4A192C]">Easy Photo Replacement:</span> Place your
        transparent PNG files in{' '}
        <span className="font-time break-all text-[11px] text-[#B84A73]">
          public/assets/images/gallery/
        </span>{' '}
        (<span className="font-time text-[11px] text-[#B84A73]">photo-01.png</span> –{' '}
        <span className="font-time text-[11px] text-[#B84A73]">photo-06.png</span>), or update{' '}
        <span className="font-time break-all text-[11px] text-[#B84A73]">
          src/config/giftConfig.ts
        </span>
        .
      </div>

      {/* Navigation Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F8DCE7] pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-4 py-2 text-xs sm:text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Gifts</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Tulips</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Responsive Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A192C]/45 backdrop-blur-xs p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="romantic-card relative max-h-[92vh] w-full max-w-[520px] overflow-y-auto rounded-[24px] p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEDD] bg-[#FFF5F8] text-[#7C4A5D] hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-1.5 pr-10 text-[11px] text-[#9E6E80]">
              <span>Frame {lightboxPhoto.slotNumber}</span>
              <span aria-hidden="true">·</span>
              <span className="font-time break-all">{lightboxPhoto.displayPath}</span>
            </div>
            <h2
              id="lightbox-title"
              className="font-handwritten mt-1 text-3xl font-bold text-[#4A192C]"
            >
              {lightboxPhoto.title}
            </h2>

            <div
              className={`mt-4 flex aspect-square max-h-[340px] w-full items-center justify-center rounded-[16px] border border-[#F2CEDE] p-4 ${
                showAlphaGrid ? 'png-transparency-grid' : 'bg-[#FFF5F8]'
              }`}
            >
              <img
                src={customPreviews[lightboxPhoto.id] || lightboxPhoto.src}
                alt={lightboxPhoto.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7C4A5D]">
              <span>{lightboxPhoto.caption}</span>
              <button
                type="button"
                onClick={() => setShowAlphaGrid((prev) => !prev)}
                className="min-h-[36px] text-xs font-semibold text-[#D8336F] hover:underline cursor-pointer"
              >
                {showAlphaGrid ? 'Use Soft Pink Backdrop' : 'Inspect Alpha Grid'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
