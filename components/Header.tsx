import { useEffect, useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { type Locale, TRANSLATIONS } from '../utils/i18n';
import { LOGO_SRC } from '../utils/loan';

interface HeaderProps {
  view: 'landing' | 'apply' | 'phone' | 'otp' | 'pin' | 'summary';
  locale: Locale;
  onToggleLocale: () => void;
  onGoHome: () => void;
  onStartApply: () => void;
}

export function Header({
  view,
  locale,
  onToggleLocale,
  onGoHome,
  onStartApply,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[locale].header;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
        scrolled || view !== 'landing'
          ? 'border-navy-100 bg-white/95 shadow-soft backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onGoHome}
          aria-label={t.homeAria}
          className="flex shrink-0 cursor-pointer items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-800"
        >
          <img
            src={LOGO_SRC}
            alt="D-Money"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </button>

        {view === 'landing' && (
          <nav aria-label={t.navAria} className="hidden items-center gap-8 md:flex">
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-muted-foreground transition-colors hover:text-navy-900"
            >
              {t.howItWorks}
            </a>
            <a
              href="#amounts"
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-muted-foreground transition-colors hover:text-navy-900"
            >
              {t.loanAmounts}
            </a>
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={t.switchAria}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-3 text-sm font-bold text-navy-800 transition-colors hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
          >
            <Globe className="size-4" aria-hidden="true" />
            <span>{t.switchLabel}</span>
          </button>

          {view === 'landing' ? (
            <button
              type="button"
              onClick={onStartApply}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-yellow-400 px-4 text-sm font-bold text-navy-950 shadow-glow transition-[background-color,transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-glow-lg active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 sm:gap-2 sm:px-6"
            >
              {t.applyLoan}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-full border border-navy-100 bg-white px-4 text-sm font-semibold text-navy-800 transition-colors hover:border-navy-200 hover:bg-navy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 sm:px-5"
            >
              {t.backHome}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
