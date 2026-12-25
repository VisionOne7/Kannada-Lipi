/**
 * Kannada text helpers: splitting text into written letters (ಅಕ್ಷರ) and
 * reading numbers out in words.
 */

// One written letter: a consonant cluster with its vowel sign, an independent
// vowel, or any other single character. Anusvara/visarga (ಂ ಃ) stay attached.
const LETTER = /[ಕ-ಹೞ]಼?(?:್\u200D?[ಕ-ಹೞ]಼?)*(?:್\u200C?|[ಾ-ೌೕೖ]+)?[ಂಃಁ]*|[ಅ-ಔೠೡ][ಂಃಁ]*|[\s\S]/gu;

const split = (text) => String(text).normalize('NFC').match(LETTER) || [];

/** "ಕನ್ನಡ" → ["ಕ", "ನ್ನ", "ಡ"]. Spaces and invisible joiners are left out. */
export const lettersOf = (text) => split(text).filter((c) => !/^[\s\u200B-\u200D]$/.test(c));

/** Reverse text letter by letter, so conjuncts and vowel signs stay whole. */
export const reverseText = (text) => split(text).reverse().join('');

const ONES = ['ಸೊನ್ನೆ', 'ಒಂದು', 'ಎರಡು', 'ಮೂರು', 'ನಾಲ್ಕು', 'ಐದು', 'ಆರು', 'ಏಳು', 'ಎಂಟು', 'ಒಂಬತ್ತು', 'ಹತ್ತು',
    'ಹನ್ನೊಂದು', 'ಹನ್ನೆರಡು', 'ಹದಿಮೂರು', 'ಹದಿನಾಲ್ಕು', 'ಹದಿನೈದು', 'ಹದಿನಾರು', 'ಹದಿನೇಳು', 'ಹದಿನೆಂಟು', 'ಹತ್ತೊಂಬತ್ತು'];
const TENS = ['', '', 'ಇಪ್ಪತ್ತು', 'ಮೂವತ್ತು', 'ನಲವತ್ತು', 'ಐವತ್ತು', 'ಅರವತ್ತು', 'ಎಪ್ಪತ್ತು', 'ಎಂಬತ್ತು', 'ತೊಂಬತ್ತು'];
// How each unit joins a ten: ಇಪ್ಪತ್ತ್ + ಐದು → ಇಪ್ಪತ್ತೈದು
const JOINED = ['', 'ೊಂದು', 'ೆರಡು', 'ಮೂರು', 'ನಾಲ್ಕು', 'ೈದು', 'ಾರು', 'ೇಳು', 'ೆಂಟು', 'ೊಂಬತ್ತು'];
const HUNDREDS = ['', 'ನೂರು', 'ಇನ್ನೂರು', 'ಮುನ್ನೂರು', 'ನಾನೂರು', 'ಐನೂರು', 'ಆರುನೂರು', 'ಏಳುನೂರು', 'ಎಂಟುನೂರು', 'ಒಂಬೈನೂರು'];
const dropU = (word) => word.slice(0, -1); // ನೂರು → ನೂರ, ಇಪ್ಪತ್ತು → ಇಪ್ಪತ್ತ

const below100 = (n) => (n < 20 ? ONES[n] : n % 10 === 0 ? TENS[n / 10] : dropU(TENS[Math.floor(n / 10)]) + JOINED[n % 10]);
const below1000 = (n) => {
    const h = Math.floor(n / 100);
    const rest = n % 100;
    if (!h) return below100(rest);
    return rest ? `${dropU(HUNDREDS[h])} ${below100(rest)}` : HUNDREDS[h];
};

function wholeInWords(n) {
    if (n < 1000) return below1000(n);
    const crore = Math.floor(n / 1e7);
    const lakh = Math.floor((n % 1e7) / 1e5);
    const thousand = Math.floor((n % 1e5) / 1000);
    const rest = n % 1000;
    const parts = [];
    if (crore) parts.push([wholeInWords(crore), 'ಕೋಟಿ', 'ಕೋಟಿಯ']);
    if (lakh) parts.push([below100(lakh), 'ಲಕ್ಷ', 'ಲಕ್ಷದ']);
    if (thousand) parts.push([below100(thousand), 'ಸಾವಿರ', 'ಸಾವಿರದ']);
    const words = parts.map(([count, unit, linked], i) => `${count} ${rest && i === parts.length - 1 ? linked : unit}`);
    if (rest) words.push(below1000(rest));
    return words.join(' ');
}

/** A number (as plain digits, e.g. "-12.5") in Kannada words, or null if it is not one. */
export function numberInWords(text) {
    const m = String(text).trim().match(/^(-?)(\d+)(?:\.(\d+))?$/);
    if (!m) return null;
    const whole = Number(m[2]);
    if (whole >= 1e12) return null;
    let words = wholeInWords(whole);
    if (m[3]) words += ` ದಶಮಾಂಶ ${[...m[3]].map((d) => ONES[Number(d)]).join(' ')}`;
    return m[1] && (whole || Number(m[3])) ? `ಋಣ ${words}` : words;
}
