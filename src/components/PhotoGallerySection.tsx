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
    <section id="gallery" aria-labelledby="gallery-heading" className="romantic-card rounded-[30px] px-10 py-9">
      {/* Header Row */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#B84A73]">
            <span>{giftConfig.gallery.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>Transparent PNG Ready (object-fit: contain)</span>
          </div>
          <h1
            id="gallery-heading"
            className="font-handwritten mt-2 text-[48px] font-bold leading-[1.1] text-[#4A192C]"
          >
            {giftConfig.gallery.heading}
          </h1>
          <p className="mt-2.5 max-w-[66ch] text-[15px] leading-relaxed text-[#744255]">
            {giftConfig.gallery.subtitle}
          </p>
        </div>

        {/* Interactive Backdrop Toggle for Transparent PNG Inspection */}
        <div className="flex items-center gap-1 rounded-xl border border-[#F0C8D9] bg-[#FFF5F8] p-1 shrink-0">
          <button
            type="button"
            onClick={() => setShowAlphaGrid(false)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !showAlphaGrid
                ? 'bg-white text-[#4A192C] shadow-xs'
                : 'text-[#8B566A] hover:text-[#4A192C]'
            }`}
          >
            Soft Pink Backdrop
          </button>
          <button
            type="button"
            onClick={() => setShowAlphaGrid(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showAlphaGrid
                ? 'bg-white text-[#4A192C] shadow-xs'
                : 'text-[#8B566A] hover:text-[#4A192C]'
            }`}
          >
            <Grid2x2 className="h-3.5 w-3.5 text-[#D8336F]" />
            <span>Alpha Grid View</span>
          </button>
        </div>
      </div>

      {/* 3-Column Desktop Polaroid Wall */}
      <div className="mt-9 grid grid-cols-3 gap-x-7 gap-y-9">
        {giftConfig.gallery.photos.map((photo) => {
          const previewSrc = customPreviews[photo.id];
          const displaySrc = previewSrc || photo.src;

          return (
            <article
              key={photo.id}
              style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
              className="group relative rounded-[20px] border border-[#F2CEDE] bg-white p-4 pb-6 shadow-[0_16px_34px_-16px_rgba(216,51,111,0.2)] transition-transform duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1.5"
            >
              {/* Pastel Washi Tape Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-1.5deg] rounded-xs bg-[#FBD4E4]/80 border border-[#F2B7CF]/60"
              />

              {/* Polaroid Transparent-PNG Frame Container */}
              <div
                className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[12px] border border-[#F6D7E5] p-5 ${
                  showAlphaGrid ? 'png-transparency-grid' : 'bg-[#FFF6FA]'
                }`}
              >
                <img
                  src={displaySrc}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Top-right expand lightbox button */}
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={`Inspect ${photo.title} in full view`}
                  className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F2C9DA] bg-white/95 text-[#7C4A5D] opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#FCE4EE] hover:text-[#4A192C] focus-visible:opacity-100 cursor-pointer"
                >
                  <Expand className="h-4 w-4" />
                </button>
              </div>

              {/* Polaroid Handwritten Caption + Slot Info */}
              <div className="mt-4 px-1">
                <div className="flex items-center justify-between text-xs text-[#9E6E80]">
                  <span>Frame {photo.slotNumber}</span>
                  <span>{previewSrc ? 'Local PNG Preview' : photo.dateLabel}</span>
                </div>
                <h2 className="font-handwritten mt-1 text-[28px] leading-tight text-[#4A192C]">
                  {photo.title}
                </h2>
                <p className="mt-0.5 text-xs text-[#8B566A]">{photo.caption}</p>

                {/* Preview local transparent PNG or reset */}
                <div className="mt-3.5 flex items-center justify-between border-t border-[#F9E3EC] pt-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C83269] transition-colors hover:text-[#9E1C4D] cursor-pointer">
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Preview Local PNG</span>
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
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8B566A] hover:text-[#4A192C] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  ) : (
                    <span className="font-time text-[11px] text-[#AD7D8E]">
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
      <div className="mt-9 rounded-[20px] border border-[#F5D6E3] bg-[#FFF8FB] px-6 py-4 text-sm text-[#744255]">
        <span className="font-semibold text-[#4A192C]">Easy Photo Replacement:</span> Place your
        transparent PNG files inside{' '}
        <span className="font-time text-xs text-[#B84A73]">public/assets/images/gallery/</span>{' '}
        named <span className="font-time text-xs text-[#B84A73]">photo-01.png</span> through{' '}
        <span className="font-time text-xs text-[#B84A73]">photo-06.png</span>, or customize paths
        and captions in <span className="font-time text-xs text-[#B84A73]">src/config/giftConfig.ts</span>.
      </div>

      {/* Navigation Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-[#F8DCE7] pt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#EDB8CE] bg-[#FFF8FB] px-5 py-3 text-sm font-medium text-[#7C4A5D] transition-colors hover:bg-[#FCE8F0] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Gift Boxes</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-[#D8336F] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.48)] transition-colors hover:bg-[#BD235B] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Next: Favorite Tulips</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Lightbox Modal for Full Transparent PNG Viewing */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A192C]/45 backdrop-blur-xs p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="romantic-card relative w-full max-w-[640px] rounded-[28px] p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEDD] bg-[#FFF5F8] text-[#7C4A5D] hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs text-[#9E6E80]">
              <span>Frame {lightboxPhoto.slotNumber}</span>
              <span aria-hidden="true">·</span>
              <span className="font-time">{lightboxPhoto.src}</span>
            </div>
            <h2
              id="lightbox-title"
              className="font-handwritten mt-1 text-4xl font-bold text-[#4A192C]"
            >
              {lightboxPhoto.title}
            </h2>

            <div
              className={`mt-5 flex h-[400px] w-full items-center justify-center rounded-[20px] border border-[#F2CEDE] p-6 ${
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

            <div className="mt-4 flex items-center justify-between text-sm text-[#7C4A5D]">
              <span>{lightboxPhoto.caption}</span>
              <button
                type="button"
                onClick={() => setShowAlphaGrid((prev) => !prev)}
                className="text-xs font-semibold text-[#D8336F] hover:underline cursor-pointer"
              >
                {showAlphaGrid ? 'Switch to Soft Pink Backdrop' : 'Inspect Transparency Grid'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
