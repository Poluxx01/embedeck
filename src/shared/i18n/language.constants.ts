import { storage } from 'wxt/utils/storage';

export enum Language {
  ARABIC = 'ar',
  AUTOMATIC = 'auto',
  BRAZILIAN_PORTUGUESE = 'pt_BR',
  DUTCH = 'nl',
  ENGLISH = 'en',
  EUROPEAN_PORTUGUESE = 'pt_PT',
  FRENCH = 'fr',
  GERMAN = 'de',
  ITALIAN = 'it',
  SPANISH = 'es',
}

export const TRANSLATIONS = Object.values(Language).filter((language) => language !== Language.AUTOMATIC);

export const languageItem = storage.defineItem<Language>('local:language', {
  fallback: Language.AUTOMATIC,
});
