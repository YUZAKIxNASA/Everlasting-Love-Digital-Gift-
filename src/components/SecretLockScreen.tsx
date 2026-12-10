import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Delete, Lock, QrCode, RotateCcw, Unlock } from 'lucide-react';
import { giftConfig } from '../config/giftConfig';
import { IllustrationFrame } from './IllustrationFrame';

interface SecretLockScreenProps {
  onBack: () => void;
  onUnlocked: () => void;
  onOpenQr: () => void;
}

export const SecretLockScreen: React.FC<SecretLockScreenProps> = ({
  onBack,
  onUnlocked,
  onOpenQr,
}) => {
  const [codeLength, setCodeLength] = useState<number>(4);
  const [enteredCode, setEnteredCode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [errorCount, setErrorCount] = useState<number>(0);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [justUnlocked, setJustUnlocked] = useState<boolean>(false);

  // Fetch expected digit count from server without ever exposing the actual code
  useEffect(() => {
    let active = true;
    fetch('/api/lock-meta')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.codeLength === 'number') {
          setCodeLength(data.codeLength);
        }
      })
      .catch(() => {
        // Default 4-dot visual if metadata endpoint is unreachable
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
      const response = await fetch('/api/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: enteredCode }),
      });

      const data = await response.json();

      if (response.ok && data?.unlocked === true) {
        setJustUnlocked(true);
        window.setTimeout(() => {
          onUnlocked();
        }, 550);
        return;
      }

      const nextErrIndex = errorCount % giftConfig.lock.errorMessages.length;
      const cuteMessage =
        response.status === 429 && data?.message
          ? data.message
          : giftConfig.lock.errorMessages[nextErrIndex];
      setErrorMsg(cuteMessage);
      setErrorCount((prev) => prev + 1);
      setEnteredCode('');
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 450);
    } catch {
      setErrorMsg('Could not reach the lock service right now. Please try again in a second.');
    } finally {
      setIsVerifying(false);
    }
  }, [enteredCode, errorCount, isVerifying, justUnlocked, onUnlocked]);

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
      className="mx-auto flex min-h-screen w-full max-w-[1160px] items-center justify-center px-6 py-8"
    >
      <div className="romantic-card w-full rounded-[32px] px-10 py-8">
        {/* Top bar inside card */}
        <div className="mb-7 flex items-center justify-between gap-4 border-b border-[#F8DCE7] pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#7C4A5D] transition-colors hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Welcome</span>
          </button>

          <div className="flex items-center gap-2 text-sm text-[#9E6E80]">
            <span>Secret Entry</span>
            <span aria-hidden="true">·</span>
            <span>Server-Verified Passcode</span>
          </div>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 rounded-xl border border-[#F2C9D9] bg-[#FFF5F8] px-4 py-2 text-sm font-medium text-[#6B3348] transition-colors hover:bg-[#FCE4EE] hover:text-[#4A192C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <QrCode className="h-4 w-4 text-[#D8336F]" />
            <span>QR Entry Card</span>
          </button>
        </div>

        <div className="grid grid-cols-12 items-center gap-10">
          {/* Left Column: Romantic Lock Illustration + Message */}
          <div className="col-span-6 flex flex-col items-center text-center">
            <div className="animate-gentle-sway w-[276px]">
              <IllustrationFrame
                src={giftConfig.illustrations.lockLoveCharm}
                alt="Cute pastel strawberry-pink heart padlock with a tiny white kitten holding a golden key"
                aspectClassName="aspect-square"
                fallbackTitle="Secret Heart Lock"
              />
            </div>

            <h1
              id="lock-heading"
              className="font-handwritten mt-5 text-[46px] font-bold leading-tight text-[#4A192C]"
            >
              {giftConfig.lock.heading}
            </h1>
            <p className="mt-2.5 max-w-[44ch] text-[15px] leading-relaxed text-[#744255]">
              {giftConfig.lock.message}
            </p>
            <p className="mt-2.5 text-sm font-medium text-[#B84A73]">{giftConfig.lock.clue}</p>
          </div>

          {/* Right Column: Numeric Heart Keypad */}
          <div className="col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[376px] rounded-[26px] border border-[#F4D0DF] bg-[#FFF9FB] p-6">
              <div className="flex items-center justify-between text-xs font-medium text-[#8B566A]">
                <span className="inline-flex items-center gap-1.5">
                  {justUnlocked ? (
                    <Unlock className="h-4 w-4 text-[#D8336F]" />
                  ) : (
                    <Lock className="h-4 w-4 text-[#D8336F]" />
                  )}
                  <span>{justUnlocked ? 'Unlocked!' : 'Enter Secret Code'}</span>
                </span>
                <span>Keyboard 0–9 supported</span>
              </div>

              {/* Hidden Dots Display */}
              <div
                aria-label={`Passcode digits entered: ${enteredCode.length} of ${codeLength}`}
                className={`mt-4 flex h-14 items-center justify-center gap-4 rounded-2xl border border-[#F0C8D9] bg-white px-5 ${
                  isShaking ? 'animate-shake border-[#D8336F]' : ''
                }`}
              >
                {Array.from({ length: dotCount }).map((_, idx) => {
                  const isFilled = idx < enteredCode.length;
                  return (
                    <span
                      key={idx}
                      className={`h-3.5 w-3.5 rounded-full transition-all duration-150 ${
                        isFilled
                          ? 'scale-110 bg-[#D8336F] shadow-[0_0_0_4px_rgba(216,51,111,0.14)]'
                          : 'border-2 border-[#E7BDD0] bg-[#FFF5F8]'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Cute Error or Success Feedback */}
              <div className="mt-2.5 min-h-[34px] text-center" aria-live="assertive">
                {errorMsg && (
                  <p className="text-xs font-medium leading-relaxed text-[#C52960]">{errorMsg}</p>
                )}
                {justUnlocked && (
                  <p className="text-sm font-semibold text-[#C52960]">
                    Heart unlocked! Opening your birthday celebration...
                  </p>
                )}
              </div>

              {/* Numeric Keypad 0–9 + Clear + Delete */}
              <div className="mt-1.5 grid grid-cols-3 gap-2.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    disabled={isVerifying || justUnlocked}
                    className="flex h-12 items-center justify-center rounded-xl border border-[#F2CEDD] bg-white text-lg font-semibold text-[#4A192C] shadow-[0_2px_0_#F6D7E5] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E7A8C3] hover:bg-[#FFF3F7] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isVerifying || justUnlocked}
                  aria-label="Clear entered digits"
                  className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-[#F2CEDD] bg-[#FFF2F7] text-xs font-semibold text-[#7C4A5D] transition-colors hover:bg-[#FCE1EC] hover:text-[#4A192C] focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDigit('0')}
                  disabled={isVerifying || justUnlocked}
                  className="flex h-12 items-center justify-center rounded-xl border border-[#F2CEDD] bg-white text-lg font-semibold text-[#4A192C] shadow-[0_2px_0_#F6D7E5] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E7A8C3] hover:bg-[#FFF3F7] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                >
                  0
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isVerifying || justUnlocked}
                  aria-label="Delete last digit"
                  className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-[#F2CEDD] bg-[#FFF2F7] text-xs font-semibold text-[#7C4A5D] transition-colors hover:bg-[#FCE1EC] hover:text-[#4A192C] focus-visible:outline-2 focus-visible:outline-[#D8336F] disabled:opacity-50 cursor-pointer"
                >
                  <Delete className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>

              {/* Unlock Button */}
              <button
                type="button"
                onClick={() => void handleUnlock()}
                disabled={isVerifying || justUnlocked}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D8336F] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(216,51,111,0.5)] transition-colors hover:bg-[#BD235B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8336F] disabled:opacity-60 cursor-pointer"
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
