import { ArrowRight } from 'lucide-react';
import { type Locale, TRANSLATIONS } from '../utils/i18n';
import { formatDJF } from '../utils/loan';
import { AmountSlider } from './AmountSlider';
import { SpeedLines } from './SpeedLines';

interface LandingViewProps {
  locale: Locale;
  selectedAmount: number;
  onAmountChange: (amount: number) => void;
  onApply: () => void;
}

export function LandingView({
  locale,
  selectedAmount,
  onAmountChange,
  onApply,
}: LandingViewProps) {
  const t = TRANSLATIONS[locale].landing;

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_10%,var(--color-yellow-100),transparent_70%),radial-gradient(45%_45%_at_0%_55%,var(--color-navy-100),transparent_70%)]"
        />
        <SpeedLines variant="light" className="hidden opacity-75 md:block" />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8">
          <div className="animate-rise text-center lg:text-left">
            <h1
              id="hero-title"
              className="mx-auto max-w-2xl text-balance text-4xl leading-[1.08] font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:mx-0 lg:text-[3.25rem]"
            >
              {t.headlineStart}
              <span className="highlight-underline text-navy-700">
                {t.headlineHighlight}
              </span>
              .
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {t.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={onApply}
                className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-yellow-400 px-8 text-base font-bold text-navy-950 shadow-glow transition-[background-color,transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-glow-lg active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
              >
                {t.applyLoan}
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
              <a
                href="#how-it-works"
                className="inline-flex min-h-14 items-center justify-center whitespace-nowrap rounded-full border border-navy-100 bg-white px-7 text-base font-semibold text-navy-800 shadow-soft transition-[background-color,border-color,transform] duration-200 ease-out-soft hover:-translate-y-0.5 hover:border-navy-200 hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
              >
                {t.howItWorksCta}
              </a>
            </div>
          </div>

          <div
            id="amounts"
            className="animate-rise scroll-mt-24 rounded-3xl border border-navy-100 bg-white p-6 shadow-lifted sm:p-8"
            style={{ animationDelay: '100ms' }}
          >
            <AmountSlider
              id="hero-amount-slider"
              locale={locale}
              value={selectedAmount}
              onChange={onAmountChange}
              label={t.sliderLabel}
              showPresets={false}
            />

            <div className="mt-7 border-t border-navy-100 pt-6">
              <button
                type="button"
                onClick={onApply}
                className="inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-navy-800 px-6 text-base font-bold text-white transition-[background-color,transform] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-navy-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                {t.applyForAmount(formatDJF(selectedAmount, locale))}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        aria-labelledby="how-title"
        className="scroll-mt-20 border-t border-navy-100 bg-surface py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <h2
              id="how-title"
              className="text-balance text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl"
            >
              {t.howTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.howSubtitle}
            </p>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute top-12 right-[16%] left-[16%] hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--color-navy-200)_0_10px,transparent_10px_18px)] lg:block"
            />
            <ol className="relative grid gap-5 lg:grid-cols-3">
              {t.steps.map((step) => (
                <li
                  key={step.number}
                  className="flex flex-col items-center rounded-3xl border border-navy-100 bg-white p-7 text-center shadow-soft"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-yellow-400 text-lg font-extrabold text-navy-950 ring-8 ring-white">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
