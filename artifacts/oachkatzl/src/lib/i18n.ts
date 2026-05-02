import de from '../i18n/de.json';
import en from '../i18n/en.json';
import fr from '../i18n/fr.json';
import cs from '../i18n/cs.json';
import it from '../i18n/it.json';

export type Locale = 'de' | 'en' | 'fr' | 'cs' | 'it';

const translations: Record<Locale, Record<string, string>> = { de, en, fr, cs, it };

export function t(locale: Locale, key: string): string {
  return translations[locale]?.[key] ?? translations['de'][key] ?? key;
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, maybeLocale] = url.pathname.split('/');
  if (maybeLocale && ['en', 'fr', 'cs', 'it'].includes(maybeLocale)) {
    return maybeLocale as Locale;
  }
  return 'de';
}

export function localePath(locale: Locale, path: string): string {
  if (locale === 'de') return path;
  const cleaned = path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${cleaned}`;
}

export const LOCALES: { code: Locale; label: string; hreflang: string }[] = [
  { code: 'de', label: 'DE', hreflang: 'de-AT' },
  { code: 'en', label: 'EN', hreflang: 'en-US' },
  { code: 'fr', label: 'FR', hreflang: 'fr-FR' },
  { code: 'cs', label: 'CS', hreflang: 'cs-CZ' },
  { code: 'it', label: 'IT', hreflang: 'it-IT' },
];

export const BASE_URL = 'https://oachkatzl.com';

export function localizedEntry(
  data: { title: string; description: string; [key: string]: unknown },
  locale: Locale
): { title: string; description: string } {
  if (locale === 'de') return { title: data.title, description: data.description };
  return {
    title: (data[`title_${locale}`] as string | undefined) || data.title,
    description: (data[`description_${locale}`] as string | undefined) || data.description,
  };
}
