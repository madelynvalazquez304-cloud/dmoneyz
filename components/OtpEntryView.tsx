import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { type Locale, TRANSLATIONS } from '../utils/i18n';
import { getPhoneDigits } from '../utils/loan';
import { SpeedLines } from './SpeedLines';

const OTP_LENGTH = 6;
const INITIAL_SECONDS = 59;

interface OtpEntryViewProps {
  locale: Locale;
  error: string | null;
  phone: string;
  initialOtp: string;
  onBack: () => void;
  onContinue: (otp: string) => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function OtpEntryView({
  locale,
  error,
  phone,
  initialOtp,
  onBack,
  onContinue,
}: OtpEntryViewProps) {
  const t = TRANSLATIONS[locale].otp;
  const [digits, setDigits] = useState<string[]>(() => {
    const clean = initialOtp.replace(/\D/g, '').slice(0, OTP_LENGTH);
    return Array.from({ length: OTP_LENGTH }, (_, i) => clean[i] ?? '');
  });
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const otpValue = digits.join('');
  const isComplete = otpValue.length === OTP_LENGTH;
  const phoneDigits = getPhoneDigits(phone);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  function handleDigitChange(index: number, raw: string) {
    const onlyDigits = raw.replace(/\D/g, '');
    if (!onlyDigits) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (onlyDigits.length > 1) {
      const chars = onlyDigits.slice(0, OTP_LENGTH - index).split('');
      setDigits((prev) => {
        const next = [...prev];
        chars.forEach((char, offset) => {
          next[index + offset] = char;
        });
        return next;
      });
      const targetIndex = Math.min(index + chars.length, OTP_LENGTH - 1);
      inputRefs.current[targetIndex]?.focus();
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = onlyDigits;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setDigits((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    setDigits(Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? ''));
    const nextFocus = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  }

  function handleResend() {
    setDigits(Array(OTP_LENGTH).fill(''));
    setSecondsLeft(INITIAL_SECONDS);
    inputRefs.current[0]?.focus();
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isComplete) return;
    onContinue(otpValue);
  }

  return (
    <section
      aria-labelledby="otp-step-title"
      className="relative isolate flex flex-1 flex-col overflow-hidden pt-26 pb-12 sm:pt-32 sm:pb-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_90%_5%,var(--color-yellow-100),transparent_68%),radial-gradient(45%_45%_at_0%_60%,var(--color-navy-100),transparent_70%)]"
      />
      <SpeedLines variant="light" className="hidden opacity-50 md:block" />

      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            aria-label={t.backAria}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <span className="text-sm font-semibold text-muted-foreground">
            {t.stepLabel}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-navy-100"
        >
          <div className="h-full w-3/4 rounded-full bg-yellow-400 transition-all duration-300" />
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="animate-rise flex flex-1 flex-col justify-between rounded-3xl border border-navy-100 bg-white p-6 shadow-lifted sm:min-h-[30rem] sm:p-10"
        >
          <div>
            <h1
              id="otp-step-title"
              className="text-3xl font-extrabold tracking-tight text-navy-950"
            >
              {t.title}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
              {t.subtitlePrefix}{' '}
              <span className="font-semibold text-navy-900 tabular-nums">
                (+253) {phoneDigits}
              </span>
            </p>

            <div className="mt-8 grid grid-cols-6 gap-2 sm:gap-3" role="group" aria-label={t.groupAria}>
              {digits.map((digit, index) => {
                const isFocused = focusedIndex === index;
                return (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                    maxLength={OTP_LENGTH}
                    value={digit}
                    aria-label={t.digitAria(index + 1)}
                    onFocus={(e) => {
                      setFocusedIndex(index);
                      e.target.select();
                    }}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className={`h-14 w-full rounded-xl border-2 text-center text-2xl font-bold text-navy-950 tabular-nums transition-[border-color,box-shadow,background-color] duration-150 focus:outline-none sm:h-16 ${
                      isFocused
                        ? 'border-navy-800 bg-white ring-4 ring-yellow-400/35'
                        : digit
                          ? 'border-navy-200 bg-surface'
                          : 'border-navy-100 bg-white hover:border-navy-200'
                    }`}
                  />
                );
              })}
            </div>

            {error && (
              <p className="mt-4 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between">
              {secondsLeft > 0 ? (
                <p className="text-base font-bold text-navy-800 tabular-nums">
                  {formatTimer(secondsLeft)}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="inline-flex min-h-10 cursor-pointer items-center text-sm font-bold text-navy-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
                >
                  {t.resend}
                </button>
              )}
            </div>
          </div>

          <div className="mt-14 pt-6 sm:mt-20">
            <button
              type="submit"
              disabled={!isComplete}
              className={`inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-2xl px-8 text-base font-bold transition-[background-color,color,transform,box-shadow] duration-200 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 ${
                isComplete
                  ? 'cursor-pointer bg-navy-800 text-white shadow-soft hover:-translate-y-0.5 hover:bg-navy-700 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-navy-200/80 text-white'
              }`}
            >
              {t.continue}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
