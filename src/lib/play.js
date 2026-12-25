/**
 * Helpers for the ಆಡುತ್ತಾ ಕಲಿ games: saved steps, soft sounds, read-aloud
 * and the maze walk. Everything runs on the device.
 */
const STEPS_KEY = 'kl_play_steps';
const SOUND_KEY = 'kl_play_sound';

const KN = '೦೧೨೩೪೫೬೭೮೯';
export const kn = (n) => String(n).replace(/[0-9]/g, (d) => KN[d]);

export const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

export function readSteps() {
    try {
        const v = JSON.parse(localStorage.getItem(STEPS_KEY) || '[]');
        return Array.isArray(v) ? v : [];
    } catch {
        return [];
    }
}

export function saveSteps(ids) {
    try { localStorage.setItem(STEPS_KEY, JSON.stringify(ids)); } catch { /* storage blocked */ }
}

export const soundOn = () => { try { return localStorage.getItem(SOUND_KEY) !== '0'; } catch { return true; } };
export const setSoundOn = (on) => { try { localStorage.setItem(SOUND_KEY, on ? '1' : '0'); } catch { /* storage blocked */ } };

// Short notes made in the browser, so there are no sound files to download.
const TUNES = { tap: [523], good: [659, 784], oops: [330, 294], win: [523, 659, 784, 1047] };
let audio = null;
/** The page's one audio context, or null when the device has no audio. */
export function getAudio() {
    try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)();
        if (audio.state === 'suspended') audio.resume();
        return audio;
    } catch {
        return null;
    }
}
export function playSound(name) {
    if (!soundOn() || !getAudio()) return;
    try {
        TUNES[name].forEach((freq, i) => {
            const at = audio.currentTime + i * 0.11;
            const osc = audio.createOscillator();
            const gain = audio.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.0001, at);
            gain.gain.exponentialRampToValueAtTime(0.12, at + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
            osc.connect(gain).connect(audio.destination);
            osc.start(at);
            osc.stop(at + 0.22);
        });
    } catch { /* no audio on this device */ }
}

/** A Kannada voice installed on this device, or null. Online voices are not used. */
export function localKannadaVoice() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    return window.speechSynthesis.getVoices().find((v) => v.localService && /^kn\b/i.test(v.lang)) || null;
}

export function speak(text, voice) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
}

export const MOVES = {
    up: { dr: -1, dc: 0, deg: 0 },
    right: { dr: 0, dc: 1, deg: 90 },
    down: { dr: 1, dc: 0, deg: 180 },
    left: { dr: 0, dc: -1, deg: 270 },
};

export function parseMaze(rows) {
    const find = (ch) => {
        const r = rows.findIndex((row) => row.includes(ch));
        return { r, c: rows[r].indexOf(ch) };
    };
    return { rows, start: find('S'), goal: find('G') };
}

/** Walks the cards. Returns every position and how it ended: 'win' | 'bump' | 'short'. */
export function walkMaze({ rows, start, goal }, cards) {
    const path = [];
    let { r, c } = start;
    for (const card of cards) {
        const m = MOVES[card];
        const nr = r + m.dr;
        const nc = c + m.dc;
        if (!rows[nr] || !rows[nr][nc] || rows[nr][nc] === '#') return { path: [...path, { r, c, deg: m.deg, bump: true }], end: 'bump' };
        r = nr;
        c = nc;
        path.push({ r, c, deg: m.deg });
        if (r === goal.r && c === goal.c) return { path, end: 'win' };
    }
    return { path, end: 'short' };
}

/** The same cards as a K-Lipi turtle program. */
export function cardsToCode(cards) {
    let deg = null;
    return cards.flatMap((card) => {
        const next = MOVES[card].deg;
        const turn = next === deg ? [] : [`ದಿಕ್ಕು(${kn(next)})`];
        deg = next;
        return [...turn, 'ಮುಂದೆ(೫೦)'];
    }).join('\n');
}
