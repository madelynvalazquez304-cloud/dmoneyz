import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ListChecks, User } from 'lucide-react';
import { type Locale, TRANSLATIONS } from '../utils/i18n';
import {
  LOAN_PURPOSES,
  type LoanApplicationData,
  type LoanPurposeValue,
  formatDJF,
} from '../utils/loan';
import { AmountSlider } from './AmountSlider';
import { SpeedLines } from './SpeedLines';

interface LoanApplicationViewProps {
  locale: Locale;
  initialData: LoanApplicationData;
  onBack: () => void;
  onSubmit: (data: Pick<LoanApplicationData, 'fullName' | 'purpose' | 'amount'>) => void;
}

interface FormErrors {
  fullName?: boolean;
  purpose?: boolean;
}

export function LoanApplicationView({
  locale,
  initialData,
  onBack,
  onSubmit,
}: LoanApplicationViewProps) {
  const t = TRANSLATIONS[locale].apply;
  const [fullName, setFullName] = useState(initialData.fullName);
  const [purpose, setPurpose] = useState<LoanPurposeValue | ''>(initialData.purpose);
  const [amount, setAmount] = useState(initialData.amount);
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = true;
    }

    if (!purpose) {
      nextErrors.purpose = true;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      fullName: trimmedName,
      purpose,
      amount,
    });
  }

  return (
    <section
      aria-labelledby="apply-title"
      className="relative isolate flex-1 overflow-hidden pt-26 pb-16 sm:pt-32 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_90%_5%,var(--color-yellow-100),transparent_68%),radial-gradient(45%_45%_at_0%_60%,var(--color-navy-100),transparent_70%)]"
      />
      <SpeedLines variant="light" className="hidden opacity-50 md:block" />

      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.back}
          </button>
          <span className="text-sm font-semibold text-muted-foreground">
            {t.stepLabel}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-navy-100"
        >
          <div className="h-full w-1/4 rounded-full bg-yellow-400 transition-all duration-300" />
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="animate-rise rounded-3xl border border-navy-100 bg-white p-6 shadow-lifted sm:p-10"
        >
          <h1
            id="apply-title"
            className="text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl"
          >
            {t.title}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">{t.subtitle}</p>

          <div className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="applicant-name"
                className="mb-2 block text-sm font-semibold text-navy-800"
              >
                {t.fullNameLabel}
              </label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy-600"
                />
                <input
                  id="applicant-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  placeholder={t.fullNamePlaceholder}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'name-error' : undefined}
                  className={`min-h-13 w-full rounded-2xl border bg-surface pr-4 pl-12 text-base font-medium text-navy-950 placeholder:text-navy-300 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-navy-100 focus:border-navy-800 focus:ring-yellow-400/50'
                  }`}
                />
              </div>
              {errors.fullName && (
                <p id="name-error" className="mt-2 text-sm font-medium text-red-600">
                  {t.fullNameError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="loan-purpose"
                className="mb-2 block text-sm font-semibold text-navy-800"
              >
                {t.purposeLabel}
              </label>
              <div className="relative">
                <ListChecks
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-navy-600"
                />
                <select
                  id="loan-purpose"
                  name="purpose"
                  value={purpose}
                  onChange={(e) => {
                    setPurpose(e.target.value as LoanPurposeValue | '');
                    if (errors.purpose) {
                      setErrors((prev) => ({ ...prev, purpose: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.purpose)}
                  aria-describedby={errors.purpose ? 'purpose-error' : undefined}
                  className={`min-h-13 w-full cursor-pointer appearance-none rounded-2xl border bg-surface pr-12 pl-12 text-base font-medium transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    purpose ? 'text-navy-950' : 'text-navy-300'
                  } ${
                    errors.purpose
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-navy-100 focus:border-navy-800 focus:ring-yellow-400/50'
                  }`}
                >
                  <option value="" disabled className="text-navy-300">
                    {t.purposePlaceholder}
                  </option>
                  {LOAN_PURPOSES.map((option) => (
                    <option key={option.value} value={option.value} className="text-navy-950">
                      {t.purposes[option.value]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-navy-700"
                />
              </div>
              {errors.purpose && (
                <p id="purpose-error" className="mt-2 text-sm font-medium text-red-600">
                  {t.purposeError}
                </p>
              )}
            </div>

            <div className="border-t border-navy-100 pt-7">
              <AmountSlider
                id="apply-amount-slider"
                locale={locale}
                value={amount}
                onChange={setAmount}
                label={t.loanAmountLabel}
                showPresets={true}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-9 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-yellow-400 px-8 text-base font-bold text-navy-950 shadow-glow transition-[background-color,transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-glow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
          >
            {t.continueWithAmount(formatDJF(amount, locale))}
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
