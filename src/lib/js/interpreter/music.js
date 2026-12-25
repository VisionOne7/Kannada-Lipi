/**
 * ಸಂಗೀತ (swara music) for K-Lipi. The runtime only records notes here;
 * the SwaraPlayer component plays them.
 */

export const NOTE_LIMIT = 400;

// Semitones above ಸ for each swara of a raga.
export const RAGAS = {
    'ಶಂಕರಾಭರಣ': { ಸ: 0, ರಿ: 2, ಗ: 4, ಮ: 5, ಪ: 7, ದ: 9, ನಿ: 11 },
    'ಮಾಯಾಮಾಳವಗೌಳ': { ಸ: 0, ರಿ: 1, ಗ: 4, ಮ: 5, ಪ: 7, ದ: 8, ನಿ: 11 },
    'ಕಲ್ಯಾಣಿ': { ಸ: 0, ರಿ: 2, ಗ: 4, ಮ: 6, ಪ: 7, ದ: 9, ನಿ: 11 },
    'ಮೋಹನ': { ಸ: 0, ರಿ: 2, ಗ: 4, ಪ: 7, ದ: 9 },
    'ಹಂಸಧ್ವನಿ': { ಸ: 0, ರಿ: 2, ಗ: 4, ಪ: 7, ನಿ: 11 },
};

const SA = 261.63; // middle C

export const createMusic = () => ({ raga: 'ಶಂಕರಾಭರಣ', notes: [] });

export function setRaga(music, name) {
    const raga = String(name ?? '').trim();
    if (!Object.hasOwn(RAGAS, raga)) {
        throw new Error(`"${raga}" ರಾಗ ಗೊತ್ತಿಲ್ಲ. ಬಳಸಿ: ${Object.keys(RAGAS).join(', ')}`);
    }
    music.raga = raga;
}

// A swara (long forms ಸಾ, ರೀ ... last two counts), then ' for the upper or . for the lower octave.
// A comma holds the note one more count; - is a rest.
const TOKEN = /\s+|(ಸಾ|ರೀ|ಗಾ|ಮಾ|ಪಾ|ದಾ|ನೀ|ರಿ|ನಿ|ಸ|ಗ|ಮ|ಪ|ದ|-)(['’]*)(\.*)|(,)/gy;
const SHORT = { ಸಾ: 'ಸ', ರೀ: 'ರಿ', ಗಾ: 'ಗ', ಮಾ: 'ಮ', ಪಾ: 'ಪ', ದಾ: 'ದ', ನೀ: 'ನಿ' };

export function addNotes(music, input, seconds) {
    const text = (Array.isArray(input) ? input.join(' ') : String(input ?? '')).replace(/ಧಾ/g, 'ದಾ').replace(/ಧ/g, 'ದ').trim();
    if (!text) throw new Error('ಸ್ವರ_ನುಡಿಸು ಕಾರ್ಯಕ್ಕೆ ಸ್ವರಗಳು ಬೇಕು. ಉದಾ: ಸ್ವರ_ನುಡಿಸು("ಸ ರಿ ಗ ಮ")');
    const beat = seconds === undefined ? 0.4 : seconds;
    if (!(beat >= 0.05 && beat <= 5)) throw new Error('ಸ್ವರದ ಅವಧಿ ೦.೦೫ ರಿಂದ ೫ ಸೆಕೆಂಡ್ ಒಳಗೆ ಇರಬೇಕು');
    const scale = RAGAS[music.raga];
    const added = [];
    TOKEN.lastIndex = 0;
    while (TOKEN.lastIndex < text.length) {
        const at = TOKEN.lastIndex;
        const m = TOKEN.exec(text);
        if (!m) throw new Error(`"${text.slice(at).split(/\s/)[0]}" ಸ್ವರ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಬಳಸಿ: ಸ ರಿ ಗ ಮ ಪ ದ ನಿ`);
        if (m[4]) {
            if (added.length) added[added.length - 1].seconds += beat;
        } else if (m[1]) {
            const swara = SHORT[m[1]] || m[1];
            const rest = swara === '-';
            if (!rest && !(swara in scale)) throw new Error(`${music.raga} ರಾಗದಲ್ಲಿ "${swara}" ಸ್ವರ ಇಲ್ಲ`);
            const octave = m[2].length - m[3].length;
            added.push({
                label: rest ? '–' : m[0],
                freq: rest ? 0 : SA * 2 ** (octave + scale[swara] / 12),
                seconds: SHORT[m[1]] ? beat * 2 : beat,
            });
        }
        if (music.notes.length + added.length > NOTE_LIMIT) throw new Error('ಸಂಗೀತ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ (೪೦೦ ಸ್ವರಗಳ ಮಿತಿ)');
    }
    music.notes.push(...added);
    return `♪ ${text.replace(/\s+/g, ' ')}`;
}

/** Notes to hand to the UI (null when the program played nothing). */
export const musicResult = (music) => (music && music.notes.length ? { raga: music.raga, notes: music.notes } : null);
