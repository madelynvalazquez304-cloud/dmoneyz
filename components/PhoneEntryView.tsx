import { useState, type FormEvent } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import { type Locale, TRANSLATIONS } from '../utils/i18n';
import { formatDjiboutiPhone, getPhoneDigits } from '../utils/loan';
import { SpeedLines } from './SpeedLines';

interface PhoneEntryViewProps {
  locale: Locale;
  error: string | null;
  initialPhone: string;
  onBack: () => void;
  onContinue: (phone: string) => void;
}

export function PhoneEntryView({
  locale,
  error,
  initialPhone,
  onBack,
  onContinue,
}: PhoneEntryViewProps) {
  const t = TRANSLATIONS[locale].phone;
  const [phone, setPhone] = useState(initialPhone);
  const [agreed, setAgreed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [errorKey, setErrorKey] = useState<'phoneError' | 'termsError' | null>(null);

  const digits = getPhoneDigits(phone);
  const canContinue = digits.length === 8 && agreed;

  function handlePhoneChange(raw: string) {
    setPhone(formatDjiboutiPhone(raw));
    if (errorKey) setErrorKey(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (digits.length !== 8) {
      setErrorKey('phoneError');
      return;
    }
    if (!agreed) {
      setErrorKey('termsError');
      return;
    }
    onContinue(formatDjiboutiPhone(digits));
  }

  return (
    <section
      aria-labelledby="phone-step-title"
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
          <div className="h-full w-1/2 rounded-full bg-yellow-400 transition-all duration-300" />
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="animate-rise flex flex-1 flex-col justify-between rounded-3xl border border-navy-100 bg-white p-6 shadow-lifted sm:min-h-[30rem] sm:p-10"
        >
          <div>
            <h1
              id="phone-step-title"
              className="text-3xl font-extrabold tracking-tight text-navy-950"
            >
              {t.title}
            </h1>
            <p className="mt-2.5 text-base text-muted-foreground">{t.subtitle}</p>

            <div className="mt-8">
              <label htmlFor="phone-entry-input" className="sr-only">
                {t.srLabel}
              </label>
              <div
                className={`flex min-h-14 items-center overflow-hidden rounded-2xl border-2 bg-white transition-colors focus-within:ring-4 ${
                  errorKey === 'phoneError' && digits.length !== 8
                    ? 'border-red-500 focus-within:border-red-500 focus-within:ring-red-100'
                    : 'border-navy-800 focus-within:border-navy-800 focus-within:ring-yellow-400/35'
                }`}
              >
                <span className="shrink-0 pl-4 pr-3 text-base font-bold text-navy-950 select-none">
                  +253
                </span>
                <input
                  id="phone-entry-input"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  autoFocus
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder={t.placeholder}
                  aria-invalid={errorKey === 'phoneError' && digits.length !== 8}
                  aria-describedby={errorKey ? 'phone-step-error' : undefined}
                  className="min-h-14 w-full bg-transparent pr-4 text-base font-medium tracking-wide text-navy-950 tabular-nums placeholder:text-navy-300 focus:outline-none"
                />
              </div>

              {error && (
                <p className="mt-2.5 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}
              {errorKey && (
                <p
                  id="phone-step-error"
                  className="mt-2.5 text-sm font-medium text-red-600"
                >
                  {t[errorKey]}
                </p>
              )}
            </div>
          </div>

          <div className="mt-14 pt-6 sm:mt-20">
            <div className="mb-5 flex items-center gap-3">
              <button
                type="button"
                role="checkbox"
                aria-checked={agreed}
                aria-label={t.termsAria}
                onClick={() => {
                  setAgreed((prev) => !prev);
                  if (errorKey) setErrorKey(null);
                }}
                className={`flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 ${
                  agreed
                    ? 'border-navy-800 bg-navy-800 text-yellow-400'
                    : 'border-navy-200 bg-white hover:border-navy-600'
                }`}
              >
                {agreed && <Check className="size-4 stroke-[3]" aria-hidden="true" />}
              </button>
              <span className="text-sm font-medium text-muted-foreground sm:text-[0.9375rem]">
                <button
                  type="button"
                  onClick={() => {
                    setAgreed((prev) => !prev);
                    if (errorKey) setErrorKey(null);
                  }}
                  className="cursor-pointer hover:text-navy-900"
                >
                  {t.agreePrefix}
                </button>{' '}
                <button
                  type="button"
                  onClick={() => setShowTerms(true)}
                  className="cursor-pointer font-bold text-navy-800 transition-colors hover:text-navy-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
                >
                  {t.termsLink}
                </button>
              </span>
            </div>

            <button
              type="submit"
              disabled={!canContinue}
              className={`inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-2xl px-8 text-base font-bold transition-[background-color,color,transform,box-shadow] duration-200 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 ${
                canContinue
                  ? 'cursor-pointer bg-navy-800 text-white shadow-soft hover:-translate-y-0.5 hover:bg-navy-700 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-navy-200/80 text-white'
              }`}
            >
              {t.continue}
            </button>
          </div>
        </form>
      </div>

      {showTerms && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-sm"
          onClick={() => setShowTerms(false)}
        >
          <div
            className="animate-rise w-full max-w-md rounded-3xl border border-navy-100 bg-white p-6 shadow-lifted sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="terms-modal-title"
                className="text-xl font-extrabold tracking-tight text-navy-950"
              >
                {t.termsModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                aria-label={t.termsCloseAria}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-navy-700 transition-colors hover:bg-navy-50"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>{t.termsParagraph1}</p>
              <p>{t.termsParagraph2}</p>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setAgreed(true);
                  setShowTerms(false);
                  if (errorKey) setErrorKey(null);
                }}
                className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-full bg-yellow-400 px-5 text-sm font-bold text-navy-950 transition-colors hover:bg-yellow-300"
              >
                {t.acceptAndContinue}
              </button>
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-navy-100 bg-white px-5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
