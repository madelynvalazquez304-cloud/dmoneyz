import { type Locale, TRANSLATIONS } from '../utils/i18n';
import {
  LOAN_MAX_DJF,
  LOAN_MIN_DJF,
  LOAN_STEP_DJF,
  QUICK_AMOUNTS_DJF,
  formatDJF,
  formatNumber,
} from '../utils/loan';

interface AmountSliderProps {
  value: number;
  onChange: (value: number) => void;
  locale: Locale;
  id?: string;
  showPresets?: boolean;
  label?: string;
}

export function AmountSlider({
  value,
  onChange,
  locale,
  id = 'loan-amount-slider',
  showPresets = true,
  label,
}: AmountSliderProps) {
  const clampedValue = Math.min(LOAN_MAX_DJF, Math.max(LOAN_MIN_DJF, value));
  const percent = ((clampedValue - LOAN_MIN_DJF) / (LOAN_MAX_DJF - LOAN_MIN_DJF)) * 100;
  const currencyName = TRANSLATIONS[locale].currencyName;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-navy-800">
          {label}
        </label>
        <span className="text-xs font-medium text-muted-foreground">
          {currencyName}
        </span>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <output
          htmlFor={id}
          className="text-4xl font-extrabold tracking-tight text-navy-900 tabular-nums sm:text-5xl"
        >
          {formatNumber(clampedValue, locale)}
        </output>
        <span className="text-lg font-extrabold text-yellow-400 sm:text-xl">
          DJF
        </span>
      </div>

      <div className="mt-5">
        <input
          id={id}
          type="range"
          min={LOAN_MIN_DJF}
          max={LOAN_MAX_DJF}
          step={LOAN_STEP_DJF}
          value={clampedValue}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={formatDJF(clampedValue, locale)}
          className="dmoney-slider"
          style={{
            background: `linear-gradient(to right, #0a2452 0%, #f8be15 ${percent}%, #dce4f0 ${percent}%, #dce4f0 100%)`,
          }}
        />
        <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-muted-foreground tabular-nums">
          <span>{formatDJF(LOAN_MIN_DJF, locale)}</span>
          <span>{formatDJF(LOAN_MAX_DJF, locale)}</span>
        </div>
      </div>

      {showPresets && (
        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {QUICK_AMOUNTS_DJF.map((preset) => {
            const active = clampedValue === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onChange(preset)}
                className={`min-h-11 cursor-pointer rounded-xl px-2 text-xs font-bold tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 sm:text-[0.8125rem] ${
                  active
                    ? 'bg-navy-800 text-white shadow-soft'
                    : 'bg-surface text-navy-800 hover:bg-yellow-100 hover:text-navy-950'
                }`}
              >
                {formatNumber(preset, locale)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
