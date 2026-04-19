import {en} from './en.js';
import {zh} from './zh.js';
import type {Language, Translations} from './types.js';

export type {Language, Translations};

const DICTIONARIES: Record<Language, Translations> = {en, zh};

let currentLang: Language = (process.env['LSP_HELPER_LANG'] as Language | undefined) === 'zh' ? 'zh' : 'en';

export function getLanguage(): Language {
  return currentLang;
}

export function setLanguage(lang: Language): void {
  currentLang = lang;
}

export function toggleLanguage(): Language {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  return currentLang;
}

export function t(key: keyof Translations): string {
  return DICTIONARIES[currentLang][key];
}
