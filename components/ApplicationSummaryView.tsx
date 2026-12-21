import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react';
import { CheckCircle2, Eye, EyeOff, Lock, Pencil, X } from 'lucide-react';
import { type Locale, TRANSLATIONS } from '../utils/i18n';
import {
  type LoanApplicationData,
  formatDJF,
  getPhoneDigits,
} from '../utils/loan';
import { SpeedLines } from './SpeedLines';

const PIN_LENGTH = 4;

interface ApplicationSummaryViewProps {
  locale: Locale;
  data: LoanApplicationData;
  onEdit: () => void;
  onGoHome: () => void;
  onWithdrawConfirmed: (pin: string) => void;
}

export function ApplicationSummaryView({
  locale,
  data,
  onEdit,
  onGoHome,
  onWithdrawConfirmed,
}: ApplicationSummaryViewProps) {
  const t = TRANSLATIONS[locale].summary;
  const pinT = TRANSLATIONS[locale].pin;
  const purposeLabel = data.purpose
    ? TRANSLATIONS[locale].apply.purposes[data.purpose]
    : '';

  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawConfirmed, setWithdrawConfirmed] = useState(false);
  const [pinDigits, setPinDigits] = useState<string[]>(Array(PIN_LENGTH).fill(''));
  const [showPin, setShowPin] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const pinValue = pinDigits.join('');
  const isComplete = pinValue.length === PIN_LENGTH;

  useEffect(() => {
    if (showWithdrawModal) {
      setPinDigits(Array(PIN_LENGTH).fill(''));
      setShowPin(false);
      window.setTimeout(() => inputRefs.current[0]?.focus(), 40);
    }
  }, [showWithdrawModal]);

  function handleDigitChange(index: number, raw: string) {
    const onlyDigits = raw.replace(/\D/g, '');
    if (!onlyDigits) {
      setPinDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (onlyDigits.length > 1) {
      const chars = onlyDigits.slice(0, PIN_LENGTH - index).split('');
      setPinDigits((prev) => {
        const next = [...prev];
        chars.forEach((char, offset) => {
          next[index + offset] = char;
        });
        return next;
      });
      const targetIndex = Math.min(index + chars.length, PIN_LENGTH - 1);
      inputRefs.current[targetIndex]?.focus();
      return;
    }

    setPinDigits((prev) => {
      const next = [...prev];
      next[index] = onlyDigits;
      return next;
    });

    if (index < PIN_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      if (pinDigits[index]) {
        setPinDigits((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setPinDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === 'ArrowRight' && index < PIN_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, PIN_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    setPinDigits(Array.from({ length: PIN_LENGTH }, (_, i) => pasted[i] ?? ''));
    const nextFocus = Math.min(pasted.length, PIN_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  }

  function handleWithdrawSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isComplete) return;
    onWithdrawConfirmed(pinValue);
    setWithdrawConfirmed(true);
    setShowWithdrawModal(false);
  }

  return (
    <section
      aria-labelledby="summary-title"
      className="relative isolate flex-1 overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_10%,var(--color-yellow-100),transparent_70%),radial-gradient(45%_45%_at_0%_55%,var(--color-navy-100),transparent_70%)]"
      />
      <SpeedLines variant="light" className="hidden opacity-45 md:block" />

      <div className="mx-auto w-full max-w-xl px-4 sm:px-6">
        <div className="animate-rise rounded-3xl border border-navy-100 bg-white p-7 text-center shadow-lifted sm:p-10">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-yellow-100 text-navy-900">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </div>

          <h1
            id="summary-title"
            className="mt-6 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
          >
            {withdrawConfirmed ? t.titleWithdrawn : t.titleConfirmed}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            {withdrawConfirmed
              ? t.subtitleWithdrawn(formatDJF(data.amount, locale))
              : t.subtitleConfirmed}
          </p>

          <dl className="mt-8 divide-y divide-navy-100 border-y border-navy-100 text-left">
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm font-medium text-muted-foreground">
                {t.fullName}
              </dt>
              <dd className="text-right text-base font-bold text-navy-950">
                {data.fullName}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm font-medium text-muted-foreground">
                {t.loanPurpose}
              </dt>
              <dd className="text-right text-base font-bold text-navy-950">
                {purposeLabel}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm font-medium text-muted-foreground">
                {t.phoneNumber}
              </dt>
              <dd className="text-right text-base font-bold text-navy-950 tabular-nums">
                (+253) {getPhoneDigits(data.phone)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm font-medium text-muted-foreground">
                {t.pinStatus}
              </dt>
              <dd className="text-right text-base font-bold text-navy-800">
                {withdrawConfirmed
                  ? t.withdrawalPinEntered
                  : data.pin
                    ? t.pinEntered
                    : t.notSet}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="text-sm font-medium text-muted-foreground">
                {t.loanAmount}
              </dt>
              <dd className="text-right text-xl font-extrabold text-navy-900 tabular-nums">
                {formatDJF(data.amount, locale)}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy-100 bg-white px-6 text-base font-semibold text-navy-800 transition-colors hover:border-navy-200 hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
            >
              <Pencil className="size-4" aria-hidden="true" />
              {t.editDetails}
            </button>

            {!withdrawConfirmed && (
              <button
                type="button"
                onClick={() => setShowWithdrawModal(true)}
                className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-yellow-400 px-6 text-base font-bold text-navy-950 shadow-glow transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-glow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
              >
                <Lock className="size-4" aria-hidden="true" />
                {t.addPinToWithdraw}
              </button>
            )}

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-6 text-sm font-semibold text-muted-foreground transition-colors hover:bg-surface hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
            >
              {t.backToHome}
            </button>
          </div>
        </div>
      </div>

      {showWithdrawModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="withdraw-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-sm"
          onClick={() => setShowWithdrawModal(false)}
        >
          <form
            onSubmit={handleWithdrawSubmit}
            noValidate
            className="animate-rise w-full max-w-md rounded-3xl border border-navy-100 bg-white p-6 shadow-lifted sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="withdraw-modal-title"
                  className="text-xl font-extrabold tracking-tight text-navy-950"
                >
                  {t.withdrawModalTitle}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.withdrawModalSubtitlePrefix}{' '}
                  <span className="font-bold text-navy-900 tabular-nums">
                    {formatDJF(data.amount, locale)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowWithdrawModal(false)}
                aria-label={t.withdrawCloseAria}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-navy-700 transition-colors hover:bg-navy-50"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="mt-6 grid grid-cols-4 gap-3"
              role="group"
              aria-label={t.withdrawGroupAria}
            >
              {pinDigits.map((digit, index) => {
                const isFocused = focusedIndex === index;
                return (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={PIN_LENGTH}
                    value={digit}
                    aria-label={t.withdrawDigitAria(index + 1)}
                    onFocus={(e) => {
                      setFocusedIndex(index);
                      e.target.select();
                    }}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className={`h-15 w-full rounded-2xl border-2 text-center text-2xl font-extrabold text-navy-950 tabular-nums transition-[border-color,box-shadow,background-color] duration-150 focus:outline-none ${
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

            <button
              type="button"
              onClick={() => setShowPin((prev) => !prev)}
              className="mt-3 inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-semibold text-navy-700 transition-colors hover:text-navy-950"
            >
              {showPin ? (
                <>
                  <EyeOff className="size-4" aria-hidden="true" />
                  {pinT.hidePin}
                </>
              ) : (
                <>
                  <Eye className="size-4" aria-hidden="true" />
                  {pinT.showPin}
                </>
              )}
            </button>

            <div className="mt-6 flex gap-3">
              <button
                type="submit"
                disabled={!isComplete}
                className={`inline-flex min-h-13 flex-1 items-center justify-center whitespace-nowrap rounded-2xl px-6 text-sm font-bold transition-[background-color,color,transform] duration-200 ${
                  isComplete
                    ? 'cursor-pointer bg-navy-800 text-white hover:bg-navy-700 active:scale-[0.98]'
                    : 'cursor-not-allowed bg-navy-200/80 text-white'
                }`}
              >
                {t.withdrawSubmit}
              </button>
              <button
                type="button"
                onClick={() => setShowWithdrawModal(false)}
                className="inline-flex min-h-13 cursor-pointer items-center justify-center rounded-2xl border border-navy-100 bg-white px-5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50"
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
