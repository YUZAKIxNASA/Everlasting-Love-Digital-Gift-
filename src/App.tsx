import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { QrCode } from 'lucide-react';
import { giftConfig } from './config/giftConfig';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SecretLockScreen } from './components/SecretLockScreen';
import { BirthdaySection } from './components/BirthdaySection';
import { GiftBoxesSection } from './components/GiftBoxesSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { TulipsSection } from './components/TulipsSection';
import { MusicPlayerSection } from './components/MusicPlayerSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { VirtualHugSection } from './components/VirtualHugSection';
import { QrInviteModal } from './components/QrInviteModal';

type Stage = 'welcome' | 'lock' | 'unlocked';

type ChapterId =
  | 'birthday'
  | 'gifts'
  | 'gallery'
  | 'tulips'
  | 'music'
  | 'letter'
  | 'hug';

interface ChapterMeta {
  id: ChapterId;
  shortLabel: string;
  stepNumber: string;
}

const CHAPTERS: ChapterMeta[] = [
  { id: 'birthday', shortLabel: 'Birthday', stepNumber: '01' },
  { id: 'gifts', shortLabel: 'Gifts', stepNumber: '02' },
  { id: 'gallery', shortLabel: 'Gallery', stepNumber: '03' },
  { id: 'tulips', shortLabel: 'Tulips', stepNumber: '04' },
  { id: 'music', shortLabel: 'Music', stepNumber: '05' },
  { id: 'letter', shortLabel: 'Letter', stepNumber: '06' },
  { id: 'hug', shortLabel: 'Hug', stepNumber: '07' },
];

const HEADER_NAV_CHAPTERS: ChapterId[] = ['birthday', 'gifts', 'gallery', 'music', 'letter'];

export default function App() {
  const [stage, setStage] = useState<Stage>('welcome');
  const [chapter, setChapter] = useState<ChapterId>('birthday');
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [openedViaQr, setOpenedViaQr] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('entry') === 'qr') {
      setOpenedViaQr(true);
    }
  }, []);

  useEffect(() => {
    const targetHash =
      stage === 'welcome' ? '#welcome' : stage === 'lock' ? '#secret-lock' : `#${chapter}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${targetHash}`
      );
    }
  }, [stage, chapter]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'welcome') {
        setStage('welcome');
      } else if (hash === 'secret-lock') {
        setStage('lock');
      } else if (stage === 'unlocked' && CHAPTERS.some((item) => item.id === hash)) {
        setChapter(hash as ChapterId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [stage]);

  const navigateChapter = (next: ChapterId) => {
    setChapter(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full text-[#4A192C]">
      <AmbientBackdrop />

      {/* Unlocked Experience Header — Compact 3-Zone Top Bar (<= 56px height on mobile) */}
      {stage === 'unlocked' && (
        <header className="sticky top-0 z-30 border-b border-[#F5D6E3] bg-[#FFF8FB]/92 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-[980px] items-center justify-between gap-4 px-4 py-2.5 sm:gap-6 sm:px-5">
            {/* Zone 1: Single-line Wordmark */}
            <button
              type="button"
              onClick={() => navigateChapter('birthday')}
              className="font-handwritten truncate text-[22px] sm:text-[24px] font-bold leading-none text-[#4A192C] transition-colors hover:text-[#D8336F] whitespace-nowrap cursor-pointer"
            >
              {giftConfig.siteTitle}
            </button>

            {/* Zone 2: 5 Concise Single-Line Text Nav Links (desktop) */}
            <nav
              aria-label="Primary surprise chapters"
              className="hidden md:flex items-center gap-5 text-[13px] font-medium text-[#7C4A5D]"
            >
              {HEADER_NAV_CHAPTERS.map((id) => {
                const item = CHAPTERS.find((c) => c.id === id)!;
                const active = chapter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigateChapter(id)}
                    className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#D8336F] font-semibold text-[#4A192C]'
                        : 'border-transparent hover:border-[#EABBD0] hover:text-[#4A192C]'
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#D8336F] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#BD235B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>QR Invite</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Responsive Stage */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {stage === 'welcome' && (
            <motion.div
              key="welcome-screen"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <WelcomeScreen
                openedViaQr={openedViaQr}
                onAccept={() => setStage('lock')}
                onOpenQr={() => setQrModalOpen(true)}
              />
            </motion.div>
          )}

          {stage === 'lock' && (
            <motion.div
              key="lock-screen"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <SecretLockScreen
                onBack={() => setStage('welcome')}
                onUnlocked={() => {
                  setStage('unlocked');
                  setChapter('birthday');
                }}
                onOpenQr={() => setQrModalOpen(true)}
              />
            </motion.div>
          )}

          {stage === 'unlocked' && (
            <motion.div
              key="unlocked-journey"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mx-auto w-full max-w-[980px] px-3 pt-3.5 pb-10 sm:px-5 sm:pt-4"
            >
              {/* Compact Horizontally-Scrollable 7-Chapter Trail (accessible at 320px+ & desktop) */}
              <nav
                aria-label="Full surprise journey steps"
                className="no-scrollbar mb-4 flex items-center justify-between gap-4 overflow-x-auto px-1 py-1"
              >
                <div className="flex items-center gap-2 text-xs text-[#8B566A]">
                  {CHAPTERS.map((step, index) => {
                    const active = chapter === step.id;
                    return (
                      <React.Fragment key={step.id}>
                        <button
                          type="button"
                          onClick={() => navigateChapter(step.id)}
                          className={`inline-flex min-h-[36px] items-center gap-1 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'font-semibold text-[#D8336F] underline decoration-[#F4A6C4] decoration-2 underline-offset-4'
                              : 'hover:text-[#4A192C]'
                          }`}
                        >
                          <span className="font-time text-[11px] opacity-75">{step.stepNumber}</span>
                          <span>{step.shortLabel}</span>
                        </button>
                        {index < CHAPTERS.length - 1 && (
                          <span aria-hidden="true" className="text-[#DEB7C7]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                <span className="hidden sm:inline text-xs text-[#9E6E80] whitespace-nowrap shrink-0">
                  For {giftConfig.recipientName}
                </span>
              </nav>

              {/* Animated Chapter Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  {chapter === 'birthday' && (
                    <BirthdaySection
                      onBack={() => setStage('welcome')}
                      onNext={() => navigateChapter('gifts')}
                    />
                  )}

                  {chapter === 'gifts' && (
                    <GiftBoxesSection
                      onBack={() => navigateChapter('birthday')}
                      onNext={() => navigateChapter('gallery')}
                    />
                  )}

                  {chapter === 'gallery' && (
                    <PhotoGallerySection
                      onBack={() => navigateChapter('gifts')}
                      onNext={() => navigateChapter('tulips')}
                    />
                  )}

                  {chapter === 'tulips' && (
                    <TulipsSection
                      onBack={() => navigateChapter('gallery')}
                      onNext={() => navigateChapter('music')}
                    />
                  )}

                  {chapter === 'music' && (
                    <MusicPlayerSection
                      onBack={() => navigateChapter('tulips')}
                      onNext={() => navigateChapter('letter')}
                    />
                  )}

                  {chapter === 'letter' && (
                    <LoveLetterSection
                      onBack={() => navigateChapter('music')}
                      onNext={() => navigateChapter('hug')}
                    />
                  )}

                  {chapter === 'hug' && (
                    <VirtualHugSection
                      onBack={() => navigateChapter('letter')}
                      onReplayJourney={() => navigateChapter('birthday')}
                      onLockAgain={() => setStage('lock')}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Quiet Personal Footer */}
              <footer className="mt-6 flex flex-col gap-2 px-1 text-xs text-[#9E6E80] sm:flex-row sm:items-center sm:justify-between">
                <span>
                  Crafted with love for {giftConfig.recipientName} · {giftConfig.senderName}
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    className="min-h-[36px] hover:text-[#4A192C] hover:underline cursor-pointer"
                  >
                    Share QR Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('lock')}
                    className="min-h-[36px] hover:text-[#4A192C] hover:underline cursor-pointer"
                  >
                    Return to Lock Screen
                  </button>
                </div>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Scannable QR Code Entry Modal */}
      <QrInviteModal isOpen={qrModalOpen} onClose={() => setQrModalOpen(false)} />
    </div>
  );
}
