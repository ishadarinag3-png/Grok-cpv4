export const SUPPORTED_LOCALES = ['en', 'pa', 'hi'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
export type ReadingLanguageMode = SupportedLocale | 'bilingual';

export interface LocaleDefinition {
  code: SupportedLocale;
  bcp47: string;
  englishName: string;
  nativeName: string;
  script: 'Latin' | 'Gurmukhi' | 'Devanagari';
  direction: 'ltr';
  encoding: 'UTF-8';
  sampleVerificationPhrase: string;
}

export const LOCALE_REGISTRY: Record<SupportedLocale, LocaleDefinition> = {
  en: {
    code: 'en',
    bcp47: 'en-IN',
    englishName: 'English',
    nativeName: 'English',
    script: 'Latin',
    direction: 'ltr',
    encoding: 'UTF-8',
    sampleVerificationPhrase: 'Criminal Law Practice Academy — Learn the Law. Understand the Courts.',
  },
  pa: {
    code: 'pa',
    bcp47: 'pa-IN',
    englishName: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    script: 'Gurmukhi',
    direction: 'ltr',
    encoding: 'UTF-8',
    sampleVerificationPhrase: 'ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਅਭਿਆਸ ਅਕੈਡਮੀ — ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਅਦਾਲਤਾਂ',
  },
  hi: {
    code: 'hi',
    bcp47: 'hi-IN',
    englishName: 'Hindi',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    direction: 'ltr',
    encoding: 'UTF-8',
    sampleVerificationPhrase: 'आपराधिक विधि अभ्यास अकादमी — भारतीय नागरिक सुरक्षा संहिता',
  },
};

export const DEFAULT_LOCALE: SupportedLocale = 'en';

export const TRANSLATION_NAMESPACES = [
  'common',
  'navigation',
  'modules',
  'roadmap',
  'judgments',
  'glossary',
  'drafting',
] as const;

export type TranslationNamespace = (typeof TRANSLATION_NAMESPACES)[number];

export function isSupportedLocale(value: string): value is SupportedLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function verifyUtf8ScriptIntegrity(
  text: string,
  expectedScript?: 'Gurmukhi' | 'Devanagari'
): boolean {
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder('utf-8', { fatal: true }).decode(encoded);
  if (decoded !== text) return false;
  if (expectedScript === 'Gurmukhi') {
    return /[\u0A00-\u0A7F]/.test(text);
  }
  if (expectedScript === 'Devanagari') {
    return /[\u0900-\u097F]/.test(text);
  }
  return text.length > 0;
}
