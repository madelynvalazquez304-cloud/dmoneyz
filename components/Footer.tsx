import { type Locale, TRANSLATIONS } from '../utils/i18n';
import { LOGO_SRC } from '../utils/loan';

interface FooterProps {
  locale: Locale;
  onGoHome: () => void;
}

export function Footer({ locale, onGoHome }: FooterProps) {
  const t = TRANSLATIONS[locale].footer;

  return (
    <footer className="relative isolate overflow-hidden bg-navy-900 text-navy-100">
      <div
        aria-hidden="true"
        className="absolute -top-36 -right-28 -z-10 size-80 rounded-full bg-yellow-400/10 blur-3xl"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onGoHome}
          aria-label={t.homeAria}
          className="inline-flex cursor-pointer items-center rounded-2xl bg-white px-4 py-2.5 shadow-soft transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
        >
          <img
            src={LOGO_SRC}
            alt="D-Money"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain"
          />
        </button>

        <p className="text-center text-sm text-navy-300 sm:text-right">
          © {new Date().getFullYear()} D-Money · {t.note}
        </p>
      </div>
    </footer>
  );
}
