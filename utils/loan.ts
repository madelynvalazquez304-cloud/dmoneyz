export const LOGO_SRC = '/assets/aistudio/unnamed__1___1__d4260e81.png';

export const LOAN_MIN_DJF = 5000;
export const LOAN_MAX_DJF = 500000;
export const LOAN_STEP_DJF = 5000;
export const LOAN_DEFAULT_DJF = 50000;

export const QUICK_AMOUNTS_DJF = [10000, 25000, 50000, 100000, 250000, 500000];

export const LOAN_PURPOSES = [
  { value: 'education', label: 'Education' },
  { value: 'business', label: 'Business' },
  { value: 'medical', label: 'Medical' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'home_rent', label: 'Home & Rent' },
  { value: 'travel_transport', label: 'Travel & Transport' },
  { value: 'family_personal', label: 'Family & Personal' },
] as const;

export type LoanPurposeValue = (typeof LOAN_PURPOSES)[number]['value'];

export interface LoanApplicationData {
  fullName: string;
  purpose: LoanPurposeValue | '';
  phone: string;
  amount: number;
  otp: string;
  pin: string;
}

export function getPurposeLabel(value: string): string {
  const match = LOAN_PURPOSES.find((item) => item.value === value);
  return match ? match.label : value;
}

export function formatNumber(amount: number, locale: 'fr' | 'en' = 'fr'): string {
  return new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDJF(amount: number, locale: 'fr' | 'en' = 'fr'): string {
  return `${formatNumber(amount, locale)} DJF`;
}

export function formatDjiboutiPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const parts: string[] = [];
  for (let i = 0; i < digits.length; i += 2) {
    parts.push(digits.slice(i, i + 2));
  }
  return parts.join(' ');
}

export function getPhoneDigits(formatted: string): string {
  return formatted.replace(/\D/g, '');
}
