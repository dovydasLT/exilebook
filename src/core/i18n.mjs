// Two languages. The Lithuanian sentence is the key, so the code reads as what the player sees;
// en.mjs holds the English for each. Data files carry both texts as { lt, en } and go through localise().

import { EN } from './en.mjs';

export const LANGS = [['lt', 'Lietuvių'], ['en', 'English']];
let lang = 'lt';

export const setLang = (next) => { lang = next === 'en' ? 'en' : 'lt'; };
export const getLang = () => lang;

/** The sentence in the current language, with {0}, {1}… filled in. */
export function t(text, ...values) {
  const s = lang === 'en' ? EN[text] ?? text : text;
  return values.length ? s.replace(/\{(\d)\}/g, (_, i) => String(values[i] ?? '')) : s;
}

const fill = (s, values) => (values.length ? s.replace(/\{(\d)\}/g, (_, i) => String(values[i] ?? '')) : s);
/** The sentence in both languages, as { lt, en }: for text that is saved into a build and read later in either. */
export const tt = (text, ...values) => ({ lt: fill(text, values), en: fill(EN[text] ?? text, values) });

const isText = (v) => typeof v.lt === 'string' && typeof v.en === 'string' && Object.keys(v).length === 2;

/** A copy of `value` in which every { lt, en } is replaced by the text of one language. */
export function localise(value, to = lang) {
  if (Array.isArray(value)) return value.map((v) => localise(v, to));
  if (!value || typeof value !== 'object') return value;
  if (isText(value)) return value[to];
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localise(v, to)]));
}
