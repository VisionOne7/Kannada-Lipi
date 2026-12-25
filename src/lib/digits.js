/** Digits follow the interface language: ೧೨೩ in Kannada, 123 in English. */
const KN = '೦೧೨೩೪೫೬೭೮೯';

export const toKn = (v) => String(v).replace(/[0-9]/g, (d) => KN[d]);
export const toEn = (v) => String(v).replace(/[೦-೯]/g, (d) => KN.indexOf(d));

/** Digits in any text, in the given language. */
export const digits = (v, lang) => (lang === 'en' ? toEn(v) : toKn(v));

/** A number with Indian grouping (12,34,567), in the given language. */
export const num = (v, lang) => digits(Number(v).toLocaleString('en-IN'), lang);

/** "ಬೆಂಗಳೂರು (Bengaluru)" → { kn: 'ಬೆಂಗಳೂರು', en: 'Bengaluru' } */
export const splitTitle = (text) => {
    const m = /^(.*?)\s*\(([A-Za-z][^)]*)\)\s*$/.exec(text);
    return m ? { kn: m[1], en: m[2] } : { kn: text, en: '' };
};
