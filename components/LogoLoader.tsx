import { LOGO_SRC } from '../utils/loan';

interface LogoLoaderProps {
  message: string;
}

export function LogoLoader({ message }: LogoLoaderProps) {
  return (
    <section
      role="status"
      aria-live="polite"
      className="relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_45%,var(--color-yellow-100),transparent_70%),radial-gradient(45%_45%_at_10%_80%,var(--color-navy-100),transparent_70%)]"
      />

      <div className="flex flex-col items-center text-center">
        <div className="relative flex size-28 items-center justify-center sm:size-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-navy-100"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-yellow-400 border-r-navy-800"
          />
          <div className="flex size-22 items-center justify-center overflow-hidden rounded-full bg-white p-3 shadow-soft sm:size-26">
            <img
              src={LOGO_SRC}
              alt="D-Money"
              referrerPolicy="no-referrer"
              className="animate-logo-breathe size-full object-contain"
            />
          </div>
        </div>

        <p className="mt-6 text-base font-bold tracking-tight text-navy-900">
          {message}
        </p>
      </div>
    </section>
  );
}
