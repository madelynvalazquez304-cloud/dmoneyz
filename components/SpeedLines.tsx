interface SpeedLinesProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const LINES = [
  { top: '14%', width: '22%', duration: '9s', delay: '0s', accent: true },
  { top: '28%', width: '14%', duration: '11s', delay: '-3.5s', accent: false },
  { top: '47%', width: '26%', duration: '10s', delay: '-1.5s', accent: true },
  { top: '65%', width: '12%', duration: '12s', delay: '-6s', accent: false },
  { top: '82%', width: '18%', duration: '9.5s', delay: '-4.5s', accent: true },
];

export function SpeedLines({ variant = 'light', className = '' }: SpeedLinesProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {LINES.map((line, index) => (
        <span
          key={index}
          className={`animate-speed-line absolute left-0 h-2 rounded-full ${
            line.accent
              ? 'bg-yellow-400/45'
              : variant === 'dark'
                ? 'bg-white/15'
                : 'bg-navy-800/10'
          }`}
          style={{
            top: line.top,
            width: line.width,
            animationDuration: line.duration,
            animationDelay: line.delay,
          }}
        />
      ))}
    </div>
  );
}
