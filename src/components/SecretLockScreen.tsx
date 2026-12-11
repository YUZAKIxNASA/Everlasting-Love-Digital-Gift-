import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Delete, Lock, QrCode, RotateCcw, Unlock } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { IllustrationFrame } from './IllustrationFrame';

interface SecretLockScreenProps {
  onBack: () => void;
  onUnlocked: () => void;
  onOpenQr: () => void;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const SecretLockScreen: React.FC<SecretLockScreenProps> = ({
  onBack,
  onUnlocked,
  onOpenQr,
}) => {
  const [codeLength, setCodeLength] = useState<number>(giftConfig.lock.staticPasscodeLength);
  const [serverMode, setServerMode] = useState<boolean | null>(null);
  const [enteredCode, setEnteredCode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [errorCount, setErrorCount] = useState<number>(0);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [justUnlocked, setJustUnlocked] = useState<boolean>(false);

  // Detect whether full-stack Express verification is available (dev/Node) or static hosting (GitHub Pages)
  useEffect(() => {
    let active = true;
    const isStaticGitHubPages =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
    if (isStaticGitHubPages) {
      setServerMode(false);
      return () => {
        active = false;
      };
    }

    fetch('./api/lock-meta')
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return null;
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (data && typeof data.codeLength === 'number') {
          setCodeLength(data.codeLength);
          setServerMode(true);
        } else {
          setServerMode(false);
        }
      })
      .catch(() => {
        if (active) setServerMode(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDigit = useCallback(
    (digit: string) => {
      if (isVerifying || justUnlocked) return;
      setErrorMsg('');
      setEnteredCode((prev) => (prev.length < Math.max(codeLength, 8) ? prev + digit : prev));
    },
    [codeLength, isVerifying, justUnlocked]
  );

  const handleDelete = useCallback(() => {
    if (isVerifying || justUnlocked) return;
    setErrorMsg('');
    setEnteredCode((prev) => prev.slice(0, -1));
  }, [isVerifying, justUnlocked]);

  const handleClear = useCallback(() => {
    if (isVerifying || justUnlocked) return;
    setErrorMsg('');
    setEnteredCode('');
  }, [isVerifying, justUnlocked]);

  const triggerError = useCallback(
    (customMessage?: string) => {
      const nextErrIndex = errorCount % giftConfig.lock.errorMessages.length;
      setErrorMsg(customMessage || giftConfig.lock.errorMessages[nextErrIndex]);
      setErrorCount((prev) => prev + 1);
      setEnteredCode('');
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 450);
    },
    [errorCount]
  );

  const handleUnlock = useCallback(async () => {
    if (isVerifying || justUnlocked) return;
    if (!enteredCode) {
      setErrorMsg('Tap the numbers on the keypad before unlocking, sweetheart!');
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 450);
      return;
    }

    setIsVerifying(true);
    setErrorMsg('');

    try {
      // 1. Primary path: server-side verification when Express backend is running
      if (serverMode !== false) {
        const response = await fetch('./api/verify-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: enteredCode }),
        });

        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          if (response.ok && data?.unlocked === true) {
            setJustUnlocked(true);
            window.setTimeout(() => onUnlocked(), 500);
            return;
          }
          triggerError(response.status === 429 && data?.message ? data.message : undefined);
          return;
        }
        // Non-JSON response (e.g. GitHub Pages 404/405 HTML page) -> fall through to static hash check
        setServerMode(false);
      }

      // 2. Static-hosting fallback (e.g. GitHub Pages): compare SHA-256 digest in browser
      const digest = await sha256Hex(enteredCode);
      if (digest === giftConfig.lock.staticPasscodeSha256) {
        setJustUnlocked(true);
        window.setTimeout(() => onUnlocked(), 500);
        return;
      }

      triggerError();
    } catch {
      // Network failure -> attempt static SHA-256 fallback cleanly
      try {
        const digest = await sha256Hex(enteredCode);
        if (digest === giftConfig.lock.staticPasscodeSha256) {
          setJustUnlocked(true);
          window.setTimeout(() => onUnlocked(), 500);
          return;
        }
        triggerError();
      } catch {
        setErrorMsg('Could not verify your secret code right now. Please try again.');
      }
    } finally {
      setIsVerifying(false);
    }
  }, [enteredCode, isVerifying, justUnlocked, onUnlocked, serverMode, triggerError]);

  // Desktop keyboard convenience: digits 0-9, Backspace, Escape, Enter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleDelete();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleClear();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        void handleUnlock();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDigit, handleDelete, handleClear, handleUnlock]);

  const dotCount = Math.max(codeLength, enteredCode.length);

  return (
    <section
      id="secret-lock"
      aria-labelledby="lock-heading"
      className="mx-auto flex min-h-screen w-full max-w-[960px] items-center justify-center px-3 py-5 sm:px-5 sm:py-7"
    >
      <div className="romantic-card w-full rounded-[24px] p-4 sm:rounded-[28px] sm:p-6 lg:px-8 lg:py-7">
        {/* Top bar inside card */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F8DCE7] pb-3.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#7C4A5D] transition-colors hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#9E6E80]">
            <span>Secret Entry</span>
            <span aria-hidden="true">·</span>
            <span>{serverMode === true ? 'Server-Verified' : 'Private Passcode'}</span>
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#F2C9D9] bg-[#FFF5F8] px-3 py-1.5 text-xs font-medium text-[#6B3348] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <QrCode className="h-3.5 w-3.5 text-[#D8336F]" />
            <span>QR Card</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8">
          {/* Left Column: Romantic Lock Illustration + Message */}
          <div className="flex flex-col items-center text-center md:col-span-6">
            <div className="animate-gentle-sway w-[168px] sm:w-[205px] lg:w-[225px]">
              <IllustrationFrame
                src={giftConfig.illustrations.lockLoveCharm}
                alt="Cute pastel strawberry-pink heart padlock with a tiny white kitten holding a golden key"
                aspectClassName="aspect-square"
                fallbackTitle="Secret Heart Lock"
              />
            </div>

            <h1
              id="lock-heading"
              className="font-handwritten mt-3.5 text-[32px] font-bold leading-tight text-[#4A192C] sm:text-[38px]"
            >
              {giftConfig.lock.heading}
            </h1>
            <p className="mt-2 max-w-[40ch] text-[13.5px] leading-relaxed text-[#744255] sm:text-[14px]">
              {giftConfig.lock.message}
            </p>
            <p className="mt-2 text-xs font-medium text-[#B84A73] sm:text-[13px]">
              {giftConfig.lock.clue}
            </p>
          </div>

          {/* Right Column: Compact Touch-Friendly Numeric Keypad */}
          <div className="flex flex-col items-center md:col-span-6">
            <div className="w-full max-w-[310px] rounded-[22px] border border-[#F4D0DF] bg-[#FFF9FB] p-4 sm:p-5">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#8B566A]">
                <span className="inline-flex items-center gap-1.5">
                  {justUnlocked ? (
                    <Unlock className="h-3.5 w-3.5 text-[#D8336F]" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-[#D8336F]" />
                  )}
                  <span>{justUnlocked ? 'Unlocked!' : 'Enter Secret Code'}</span>
                </span>
                <span className="hidden sm:inline">0–9 keys ready</span>
              </div>

              {/* Hidden Dots Display */}
              <div
                aria-label={`Passcode digits entered: ${enteredCode.length} of ${codeLength}`}
                className={`mt-3 flex h-11 items-center justify-center gap-3.5 rounded-xl border border-[#F0C8D9] bg-white px-4 ${
                  isShaking ? 'animate-shake border-[#D8336F]' : ''
                }`}
              >
                {Array.from({ length: dotCount }).map((_, idx) => {
                  const isFilled = idx < enteredCode.length;
                  return (
                    <span
                      key={idx}
                      className={`h-3 w-3 rounded-full transition-all duration-150 ${
                        isFilled
                          ? 'scale-110 bg-[#D8336F] shadow-[0_0_0_3px_rgba(216,51,111,0.14)]'
                          : 'border-2 border-[#E7BDD0] bg-[#FFF5F8]'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Cute Error or Success Feedback */}
              <div className="mt-2 min-h-[30px] text-center" aria-live="assertive">
                {errorMsg && (
                  <p className="text-[11.5px] font-medium leading-snug text-[#C52960]">
                    {errorMsg}
                  </p>
                )}
                {justUnlocked && (
                  <p className="text-xs font-semibold text-[#C52960]">
                    Heart unlocked! Opening your surprise...
                  </p>
                )}
              </div>

              {/* Numeric Keypad 0–9 + Clear + Delete (>= 44px touch targets) */}
              <div className="mt-1 grid grid-cols-3 gap-2">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    disabled={isVerifying || justUnlocked}
                    className="flex h-11 items-center justify-center rounded-xl border border-[#F2CEDD] bg-white text-base font-semibold text-[#4A192C] shadow-[0_2px_0_#F6D7E5] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E7A8C3] hover:bg-[#FFF3F7] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isVerifying || justUnlocked}
                  aria-label="Clear entered digits"
                  className="flex h-11 items-center justify-center gap-1 rounded-xl border border-[#F2CEDD] bg-[#FFF2F7] text-[11px] font-semibold text-[#7C4A5D] transition-colors hover:bg-[#FCE1EC] hover:text-[#4A192C] focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDigit('0')}
                  disabled={isVerifying || justUnlocked}
                  className="flex h-11 items-center justify-center rounded-xl border border-[#F2CEDD] bg-white text-base font-semibold text-[#4A192C] shadow-[0_2px_0_#F6D7E5] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E7A8C3] hover:bg-[#FFF3F7] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                >
                  0
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isVerifying || justUnlocked}
                  aria-label="Delete last digit"
                  className="flex h-11 items-center justify-center gap-1 rounded-xl border border-[#F2CEDD] bg-[#FFF2F7] text-[11px] font-semibold text-[#7C4A5D] transition-colors hover:bg-[#FCE1EC] hover:text-[#4A192C] focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                >
                  <Delete className="h-3.5 w-3.5" />
                  <span>Del</span>
                </button>
              </div>

              {/* Unlock Button */}
              <button
                type="button"
                onClick={() => void handleUnlock()}
                disabled={isVerifying || justUnlocked}
                className="mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D8336F] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(216,51,111,0.5)] transition-colors hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] disabled:opacity-60 cursor-pointer"
              >
                <Unlock className="h-4 w-4" />
                <span>{isVerifying ? 'Checking...' : giftConfig.lock.unlockButtonLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
