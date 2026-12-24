import React, { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
    ArrowDown, ArrowDownNarrowWide, ArrowLeft, ArrowRight, ArrowUp, Bird, Cat, Check, Copy, Delete, Dog, Fish,
    Flower2, House, Leaf, Lightbulb, Moon, Play as PlayIcon, Rabbit, RotateCcw, Shapes, ShoppingBasket, Sprout,
    Star, Sun, TreePine, Turtle, Volume2, VolumeX, Ear, Map as MapIcon,
} from 'lucide-react';
import { useLang } from '../lib/i18n';
import { highlight } from '../lib/js/highlight.js';
import { PLAY_GAMES, PLAY_STEPS, MAZES, PATTERNS, SORTS, MEMORY, ORDERS } from '../data/playSteps';
import {
    kn, shuffle, readSteps, saveSteps, soundOn, setSoundOn, playSound, localKannadaVoice, speak,
    parseMaze, walkMaze, cardsToCode, MOVES,
} from '../lib/play';
import '../components/HighlightedTextarea.css';
import './Play.css';

const ICONS = { ArrowDownNarrowWide, Bird, Cat, Copy, Dog, Fish, Flower2, House, Leaf, Moon, Rabbit, Shapes, ShoppingBasket, Sprout, Sun, TreePine, Turtle };
const ARROWS = { up: ArrowUp, right: ArrowRight, down: ArrowDown, left: ArrowLeft };
const ARROW_NAMES = { up: ['ಮೇಲೆ', 'Up'], right: ['ಬಲಕ್ಕೆ', 'Right'], down: ['ಕೆಳಗೆ', 'Down'], left: ['ಎಡಕ್ಕೆ', 'Left'] };
const SHAPES = {
    circle: { kn: 'ವೃತ್ತ', en: 'circle', color: '#D71920', el: <circle cx="24" cy="24" r="18" /> },
    square: { kn: 'ಚೌಕ', en: 'square', color: '#1971c2', el: <rect x="7" y="7" width="34" height="34" rx="5" /> },
    triangle: { kn: 'ತ್ರಿಕೋನ', en: 'triangle', color: '#2f9e44', el: <path d="M24 6 43 41H5z" strokeLinejoin="round" /> },
    star: { kn: 'ನಕ್ಷತ್ರ', en: 'star', color: '#f0a500', el: <path d="m24 5 5.6 12.3 13.4 1.5-10 9.1 2.8 13.3L24 34.5l-11.8 6.7L15 27.9 5 18.8l13.4-1.5z" /> },
};

const Shape = ({ name, size = 48 }) => <svg viewBox="0 0 48 48" width={size} height={size} fill={SHAPES[name].color} aria-hidden="true">{SHAPES[name].el}</svg>;

const TurtleArt = () => (
    <svg viewBox="-20 -24 40 44" aria-hidden="true">
        <ellipse cx="0" cy="-16" rx="5" ry="6" fill="#3F8F3A" />
        {[[-10, -7], [10, -7], [-10, 8], [10, 8]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="4" ry="3" fill="#3F8F3A" />)}
        <ellipse cx="0" cy="0" rx="10.5" ry="13" fill="#FFD700" stroke="#D71920" strokeWidth="2.4" />
        <path d="M0-13V13M-10 0H10" stroke="rgba(215,25,32,.55)" strokeWidth="1.4" />
    </svg>
);
const MangoArt = () => (
    <svg viewBox="0 0 48 48" aria-hidden="true">
        <ellipse cx="23" cy="27" rx="13" ry="17" fill="#FF9F1A" transform="rotate(-25 23 27)" />
        <ellipse cx="19" cy="22" rx="4" ry="7" fill="#FFD166" transform="rotate(-25 19 22)" />
        <path d="M31 11c3-6 9-6 13-4-3 5-8 7-13 4z" fill="#2E8B3E" />
    </svg>
);

// One card face: a picture, a word or a group of dots
const Face = ({ face, size = 40 }) => {
    if (face.icon) { const Icon = ICONS[face.icon]; return <Icon size={size} aria-hidden="true" />; }
    if (face.dots) return <span className="pl-dots" aria-hidden="true">{Array.from({ length: face.dots }, (_, i) => <i key={i} />)}</span>;
    return <span className="pl-face-text">{face.text}</span>;
};
const NAMES = { Cat: 'ಬೆಕ್ಕು', Dog: 'ನಾಯಿ', Fish: 'ಮೀನು', Rabbit: 'ಮೊಲ', Flower2: 'ಹೂವು', TreePine: 'ಮರ', Leaf: 'ಎಲೆ', Sprout: 'ಸಸಿ', House: 'ಮನೆ', Sun: 'ಸೂರ್ಯ', Turtle: 'ಆಮೆ', Bird: 'ಹಕ್ಕಿ', Moon: 'ಚಂದ್ರ' };
const faceName = (f) => f.text || (f.dots ? `${kn(f.dots)} ಚುಕ್ಕೆಗಳು` : NAMES[f.icon]);

// Timers that stop when the game closes
const useTimers = () => {
    const ids = useRef([]);
    useEffect(() => () => ids.current.forEach(clearTimeout), []);
    return (fn, ms) => { ids.current.push(setTimeout(fn, ms)); };
};

const Rounds = ({ done, total }) => (
    <div className="pl-rounds" role="img" aria-label={`${kn(done)} / ${kn(total)}`}>
        {Array.from({ length: total }, (_, i) => <span key={i} className={i < done ? 'on' : ''} />)}
    </div>
);

/* ---------- 1. Sequence: arrow cards to the mango ---------- */
const MAX_CARDS = 14;
const MazeGame = ({ level, onWin }) => {
    const { t } = useLang();
    const later = useTimers();
    const maze = useMemo(() => parseMaze(MAZES[level]), [level]);
    const [cards, setCards] = useState([]);
    const [pos, setPos] = useState({ ...maze.start, deg: 90 });
    const [active, setActive] = useState(-1);
    const mapRef = useRef(null);
    const [running, setRunning] = useState(false);
    const [msg, setMsg] = useState('');

    const home = () => { setPos({ ...maze.start, deg: 90 }); setActive(-1); };
    const add = (card) => { if (cards.length < MAX_CARDS) { playSound('tap'); setMsg(''); home(); setCards([...cards, card]); } };

    const go = () => {
        const { path, end } = walkMaze(maze, cards);
        mapRef.current?.scrollIntoView({ block: 'nearest' });
        setRunning(true);
        setMsg('');
        home();
        path.forEach((p, i) => later(() => { setPos(p); setActive(i); playSound(p.bump ? 'oops' : 'tap'); }, 350 + i * 480));
        later(() => {
            if (end === 'win') { onWin(cardsToCode(cards.slice(0, path.length))); return; }
            setRunning(false);
            setMsg(end === 'bump'
                ? t('ಅಯ್ಯೋ, ಅಲ್ಲಿ ದಾರಿ ಇಲ್ಲ! ಬಣ್ಣ ಬಂದ ಕಾರ್ಡ್ ಬದಲಿಸಿ.', "Oops, no way through! Change the coloured card.")
                : t('ಇನ್ನೂ ಸ್ವಲ್ಪ ದೂರ ಇದೆ. ಇನ್ನೊಂದು ಕಾರ್ಡ್ ಸೇರಿಸಿ.', 'Nearly there. Add another card.'));
        }, 700 + path.length * 480);
    };

    const n = maze.rows.length;
    return (
        <div className="pl-maze-wrap">
            <div className="pl-maze" ref={mapRef} style={{ '--n': n }} role="img" aria-label={t('ಆಮೆ, ಮಾವು ಮತ್ತು ಮರಗಳಿರುವ ನಕ್ಷೆ', 'Map with the turtle, mango and trees')}>
                {maze.rows.flatMap((row, r) => [...row].map((ch, c) => (
                    <div key={`${r}-${c}`} className="pl-cell">
                        {ch === '#' && <TreePine aria-hidden="true" />}
                        {ch === 'G' && <MangoArt />}
                    </div>
                )))}
                <div className={`pl-turtle${pos.bump ? ' bump' : ''}`} style={{ transform: `translate(${pos.c * 100}%, ${pos.r * 100}%)` }}>
                    <span style={{ transform: `rotate(${pos.deg}deg)` }}><TurtleArt /></span>
                </div>
            </div>

            <div className="pl-maze-side">
                <div className="pl-tray" aria-label={t('ನಿಮ್ಮ ಕಾರ್ಡ್‌ಗಳು', 'Your cards')}>
                    {cards.length === 0 && <span className="pl-tray-empty">{t('ಕೆಳಗಿನ ಬಾಣ ಒತ್ತಿ', 'Tap an arrow below')}</span>}
                    {cards.map((card, i) => {
                        const Icon = ARROWS[card];
                        return (
                            <button
                                key={i} type="button" disabled={running} className={`pl-card${i === active ? ' active' : ''}`}
                                onClick={() => { home(); setCards(cards.filter((_, k) => k !== i)); }}
                                aria-label={t(`${kn(i + 1)}: ${ARROW_NAMES[card][0]}. ತೆಗೆಯಲು ಒತ್ತಿ`, `${i + 1}: ${ARROW_NAMES[card][1]}. Tap to remove`)}
                            ><Icon size={24} /></button>
                        );
                    })}
                </div>
                <div className="pl-arrows">
                    {Object.keys(MOVES).map((card) => {
                        const Icon = ARROWS[card];
                        return <button key={card} type="button" className={`pl-arrow pl-${card}`} disabled={running} onClick={() => add(card)} aria-label={t(...ARROW_NAMES[card])}><Icon size={34} strokeWidth={3} /></button>;
                    })}
                </div>
                <div className="pl-row">
                    <button type="button" className="btn btn-secondary" disabled={running || !cards.length} onClick={() => { home(); setCards(cards.slice(0, -1)); }}><Delete size={20} /> {t('ಅಳಿಸು', 'Undo')}</button>
                    <button type="button" className="btn btn-primary pl-go" disabled={running || !cards.length} onClick={go}><PlayIcon size={22} /> {t('ಹೊರಡು', 'Go')}</button>
                </div>
                <p className="pl-msg" role="status">{msg}</p>
            </div>
        </div>
    );
};

/* ---------- 2. Loops: what comes next ---------- */
const PatternGame = ({ level, onWin }) => {
    const { t } = useLang();
    const later = useTimers();
    const units = PATTERNS[level];
    const [round, setRound] = useState(0);
    const [wrong, setWrong] = useState([]);
    const [solved, setSolved] = useState(false);

    const unit = units[round];
    const shown = Array.from({ length: Math.max(5, unit.length * 2 + 1) }, (_, i) => unit[i % unit.length]);
    const answer = unit[shown.length % unit.length];
    const options = useMemo(() => shuffle([answer, ...shuffle(Object.keys(SHAPES).filter((s) => s !== answer)).slice(0, 2)]), [round]); // eslint-disable-line react-hooks/exhaustive-deps

    const pick = (s) => {
        if (solved) return;
        if (s !== answer) { playSound('oops'); setWrong([...wrong, s]); return; }
        playSound('good');
        setSolved(true);
        later(() => {
            if (round + 1 < units.length) { setRound(round + 1); setWrong([]); setSolved(false); return; }
            onWin(`ಪುನರಾವರ್ತನೆ ನ ೧ ರಿಂದ ೩ ವರೆಗೆ: ಮುದ್ರಿಸು("${unit.map((u) => SHAPES[u].kn).join(' ')}")`);
        }, 900);
    };

    return (
        <div className="pl-center">
            <Rounds done={round + (solved ? 1 : 0)} total={units.length} />
            <div className="pl-strip">
                {shown.map((s, i) => <span key={i} className="pl-bead"><Shape name={s} /></span>)}
                <span className={`pl-bead pl-blank${solved ? ' filled' : ''}`}>{solved ? <Shape name={answer} /> : '?'}</span>
            </div>
            <div className="pl-options">
                {options.map((s) => (
                    <button key={s} type="button" className="pl-tile" disabled={wrong.includes(s)} onClick={() => pick(s)} aria-label={t(SHAPES[s].kn, SHAPES[s].en)}><Shape name={s} size={64} /></button>
                ))}
            </div>
            <p className="pl-msg" role="status">{wrong.length > 0 && !solved ? t('ಮೊದಲಿನಿಂದ ಒಂದೊಂದಾಗಿ ಹೇಳಿ ನೋಡಿ.', 'Say the row aloud from the start.') : ''}</p>
        </div>
    );
};

/* ---------- 3. If / else: two baskets ---------- */
const SortGame = ({ level, onWin }) => {
    const { t } = useLang();
    const later = useTimers();
    const data = SORTS[level];
    const items = useMemo(() => shuffle(['a', 'b'].flatMap((side) => shuffle(data[side].items).slice(0, 4).map((face) => ({ face, side })))), [data]);
    const [i, setI] = useState(0);
    const [fly, setFly] = useState('');
    const [oops, setOops] = useState(false);
    const item = items[i];
    const inBasket = (side) => items.slice(0, i).filter((x) => x.side === side);

    const drop = (side) => {
        if (fly) return;
        if (side !== item.side) { playSound('oops'); setOops(true); return; }
        playSound('good');
        setOops(false);
        setFly(side);
        later(() => {
            setFly('');
            if (i + 1 < items.length) setI(i + 1); else onWin(data.code);
        }, 420);
    };

    return (
        <div className="pl-center">
            <Rounds done={i} total={items.length} />
            <div key={i} className={`pl-item ${fly ? `fly-${fly}` : ''}${oops ? ' shake' : ''}`} aria-label={faceName(item.face)} role="img"><Face face={item.face} size={72} /></div>
            <div className="pl-baskets">
                {['a', 'b'].map((side) => (
                    <button key={side} type="button" className={`pl-basket pl-basket-${side}`} onClick={() => drop(side)}>
                        <span className="pl-basket-in">{inBasket(side).map((x, k) => <Face key={k} face={x.face} size={22} />)}</span>
                        <ShoppingBasket size={40} aria-hidden="true" />
                        <strong>{t(data[side].kn, data[side].en)}</strong>
                    </button>
                ))}
            </div>
            <p className="pl-msg" role="status">{oops ? t('ಇನ್ನೊಂದು ಬುಟ್ಟಿ ನೋಡಿ.', 'Try the other basket.') : ''}</p>
        </div>
    );
};

/* ---------- 4. Comparing: matching pairs ---------- */
const MemoryGame = ({ level, onWin }) => {
    const { t } = useLang();
    const later = useTimers();
    const pairs = MEMORY[level];
    const cards = useMemo(() => shuffle(pairs.flatMap((pair, p) => pair.map((face) => ({ face, p })))), [pairs]);
    const [open, setOpen] = useState([]);
    const [found, setFound] = useState([]);

    const flip = (i) => {
        if (open.length === 2 || open.includes(i) || found.includes(cards[i].p)) return;
        playSound('tap');
        const next = [...open, i];
        setOpen(next);
        if (next.length < 2) return;
        const same = cards[next[0]].p === cards[next[1]].p;
        later(() => {
            setOpen([]);
            if (!same) return;
            playSound('good');
            const all = [...found, cards[i].p];
            setFound(all);
            if (all.length === pairs.length) {
                const word = pairs[0][1].text;
                later(() => onWin(`ಒಂದು = "${word}"\nಎರಡು = "${word}"\nಆದರೆ ಒಂದು == ಎರಡು: ಮುದ್ರಿಸು("ಜೋಡಿ ಸಿಕ್ಕಿತು!")`), 600);
            }
        }, same ? 550 : 1100);
    };

    return (
        <div className="pl-center">
            <Rounds done={found.length} total={pairs.length} />
            <div className={`pl-memory pl-memory-${cards.length}`}>
                {cards.map((c, i) => {
                    const up = open.includes(i) || found.includes(c.p);
                    return (
                        <button key={i} type="button" className={`pl-flip${up ? ' up' : ''}${found.includes(c.p) ? ' found' : ''}`} onClick={() => flip(i)} aria-label={up ? faceName(c.face) : t(`ಕಾರ್ಡ್ ${kn(i + 1)}`, `Card ${i + 1}`)}>
                            {up ? <Face face={c.face} size={46} /> : <span className="pl-back" aria-hidden="true">ಕ</span>}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

/* ---------- 5. Sorting: smallest to biggest ---------- */
const makeNumbers = ({ count, max }) => {
    const set = new Set();
    while (set.size < count) set.add(1 + Math.floor(Math.random() * max));
    const list = [...set];
    const sorted = [...list].sort((a, b) => a - b);
    // Never start already in order
    return list.every((v, i) => v === sorted[i]) ? list.reverse() : list;
};
const OrderGame = ({ level, onWin }) => {
    const { t } = useLang();
    const later = useTimers();
    const cfg = ORDERS[level];
    const [round, setRound] = useState(0);
    const [nums, setNums] = useState(() => makeNumbers(cfg));
    const [line, setLine] = useState([]);
    const [oops, setOops] = useState(null);

    const tap = (n) => {
        const left = nums.filter((x) => !line.includes(x));
        if (n !== Math.min(...left)) { playSound('oops'); setOops(n); return; }
        playSound('tap');
        setOops(null);
        const next = [...line, n];
        setLine(next);
        if (next.length < nums.length) return;
        playSound('good');
        later(() => {
            if (round + 1 < cfg.rounds) { setRound(round + 1); setNums(makeNumbers(cfg)); setLine([]); } else onWin(`ಏರಿಕೆ(${nums.map(kn).join(', ')})`);
        }, 1000);
    };

    return (
        <div className="pl-center">
            <Rounds done={round + (line.length === nums.length ? 1 : 0)} total={cfg.rounds} />
            <div className="pl-line">
                {nums.map((_, i) => <span key={i} className={`pl-slot${line[i] ? ' on' : ''}`} style={{ '--h': i }}>{line[i] ? kn(line[i]) : ''}</span>)}
            </div>
            <div className="pl-options">
                {nums.map((n) => (
                    <button key={n} type="button" className={`pl-tile pl-num${oops === n ? ' shake' : ''}`} disabled={line.includes(n)} onClick={() => tap(n)}>{kn(n)}</button>
                ))}
            </div>
            <p className="pl-msg" role="status">{oops !== null ? t('ಇದಕ್ಕಿಂತ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಇದೆ. ಹುಡುಕಿ!', 'There is a smaller number. Find it!') : ''}</p>
        </div>
    );
};

const GAME_VIEWS = { maze: MazeGame, pattern: PatternGame, sort: SortGame, memory: MemoryGame, order: OrderGame };

/* ---------- Page ---------- */
const Play = () => {
    const { t, lang } = useLang();
    const n = (x) => (lang === 'en' ? String(x) : kn(x));
    const [params, setParams] = useSearchParams();
    const [done, setDone] = useState(readSteps);
    const [win, setWin] = useState(null);
    const [again, setAgain] = useState(0);
    const [sound, setSound] = useState(soundOn);
    const [voice, setVoice] = useState(localKannadaVoice);

    useEffect(() => {
        if (!window.speechSynthesis) return undefined;
        const load = () => setVoice(localKannadaVoice());
        window.speechSynthesis.addEventListener?.('voiceschanged', load);
        return () => { window.speechSynthesis.removeEventListener?.('voiceschanged', load); window.speechSynthesis.cancel(); };
    }, []);

    const idx = PLAY_STEPS.findIndex((s) => s.id === params.get('step'));
    const step = PLAY_STEPS[idx];
    const finished = PLAY_STEPS.filter((s) => done.includes(s.id)).length;
    const nextId = PLAY_STEPS.find((s) => !done.includes(s.id))?.id;

    const open = (id) => { setWin(null); setParams(id ? { step: id } : {}); window.scrollTo({ top: 0 }); };

    // A win belongs to the step it happened in (the browser's Back button can change the step)
    useEffect(() => { setWin(null); }, [step?.id]);

    const onWin = (code) => {
        playSound('win');
        confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 }, colors: ['#FFD700', '#D71920', '#ffffff'], disableForReducedMotion: true });
        if (!done.includes(step.id)) { const all = [...done, step.id]; setDone(all); saveSteps(all); }
        setWin(code);
    };

    const soundButton = (
        <button type="button" className="pl-round" aria-pressed={sound} onClick={() => { setSoundOn(!sound); setSound(!sound); }} aria-label={sound ? t('ಶಬ್ದ ನಿಲ್ಲಿಸಿ', 'Turn sound off') : t('ಶಬ್ದ ಹಾಕಿ', 'Turn sound on')}>
            {sound ? <Volume2 size={22} /> : <VolumeX size={22} />}
        </button>
    );

    if (step) {
        const game = PLAY_GAMES[step.game];
        const Icon = ICONS[game.icon];
        const View = GAME_VIEWS[step.game];
        const next = PLAY_STEPS[idx + 1];
        return (
            <div className="pl-page animate-in" style={{ '--game': game.color }}>
                <div className="pl-bar">
                    <button type="button" className="pl-round" onClick={() => open(null)} aria-label={t('ಏಣಿಗೆ ಹಿಂತಿರುಗಿ', 'Back to the ladder')}><MapIcon size={22} /></button>
                    <div className="pl-bar-title">
                        <span className="pl-badge"><Icon size={26} aria-hidden="true" /></span>
                        <div>
                            <h1>{t(game.kn, game.en)}</h1>
                            <span className="pl-stars" role="img" aria-label={t(`ಹಂತ ${kn(step.level)}`, `Level ${step.level}`)}>{[1, 2, 3].map((s) => <Star key={s} size={16} fill={s <= step.level ? 'currentColor' : 'none'} />)}</span>
                        </div>
                    </div>
                    {soundButton}
                </div>

                <div className="pl-how">
                    <p>{t(game.howKn, game.howEn)}</p>
                    {voice && <button type="button" className="pl-round" onClick={() => speak(game.howKn, voice)} aria-label={t('ಕೇಳಿಸಿಕೊಳ್ಳಿ', 'Listen')}><Ear size={22} /></button>}
                </div>

                <section className="pl-stage">
                    {win === null ? <View key={`${step.id}-${again}`} level={step.level} onWin={onWin} /> : (
                        <div className="pl-win" role="status">
                            <span className="pl-win-turtle"><TurtleArt /></span>
                            <h2>{t('ಶಭಾಷ್!', 'Well done!')}</h2>
                            <p className="pl-idea"><Lightbulb size={22} aria-hidden="true" /> {t(game.ideaKn, game.ideaEn)}</p>
                            <p className="pl-code-label">{t('ಇದೇ ಆಟ, ಕನ್ನಡ ಕೋಡ್‌ನಲ್ಲಿ:', 'The same game as Kannada code:')}</p>
                            <pre className="pl-code hl-theme-auto" dangerouslySetInnerHTML={{ __html: highlight(win) }} />
                            <div className="pl-row">
                                <button type="button" className="btn btn-secondary" onClick={() => { setWin(null); setAgain(again + 1); }}><RotateCcw size={20} /> {t('ಮತ್ತೆ ಆಡು', 'Play again')}</button>
                                <button type="button" className="btn btn-primary pl-go" onClick={() => open(next ? next.id : null)}>{next ? t('ಮುಂದಿನ ಮೆಟ್ಟಿಲು', 'Next step') : t('ಏಣಿ ನೋಡು', 'See the ladder')} <ArrowRight size={22} /></button>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        );
    }

    return (
        <div className="pl-page animate-in">
            <header className="pl-hero">
                <div>
                    <span className="hero-badge">{t('ತರಗತಿ ೧ ರಿಂದ ೩', 'Classes 1 to 3')}</span>
                    <h1>{t('ಆಡುತ್ತಾ ಕಲಿ', 'Play and learn')}</h1>
                    <p>{t('ಒಂದೊಂದೇ ಮೆಟ್ಟಿಲು ಹತ್ತಿ. ಟೈಪಿಂಗ್ ಬೇಡ, ಬರೀ ಒತ್ತಿ ಆಡಿ!', 'Climb one step at a time. No typing, just tap and play!')}</p>
                </div>
                <div className="pl-hero-side">
                    <span className="pl-count"><Star size={22} fill="currentColor" aria-hidden="true" /> {n(finished)} / {n(PLAY_STEPS.length)}</span>
                    {soundButton}
                </div>
            </header>

            {nextId && <button type="button" className="btn btn-primary pl-start" onClick={() => open(nextId)}><PlayIcon size={24} /> {finished ? t('ಮುಂದುವರಿಸು', 'Continue') : t('ಆಟ ಶುರು', 'Start playing')}</button>}
            {!nextId && <div className="pl-alldone" role="status"><Star size={26} fill="currentColor" aria-hidden="true" /> {t('ಏಣಿಯ ತುದಿ ಮುಟ್ಟಿದಿರಿ! ಈಗ ಆಮೆ ಸಾಹಸಕ್ಕೆ ಸಿದ್ಧ.', 'You reached the top! Ready for the turtle adventure.')} <NavLink to="/kids" className="btn btn-accent">{t('ಆಮೆ ಸಾಹಸ', 'Turtle adventure')}</NavLink></div>}

            {[1, 2, 3].map((level) => (
                <section key={level} className="pl-stretch">
                    <h2>{t(['ಮೊದಲ ಮೆಟ್ಟಿಲುಗಳು', 'ಇನ್ನೂ ಮೇಲೆ', 'ತುದಿಯತ್ತ'][level - 1], ['First steps', 'Climbing higher', 'To the top'][level - 1])}</h2>
                    <ol className="pl-ladder">
                        {PLAY_STEPS.map((s, i) => ({ s, i })).filter(({ s }) => s.level === level).map(({ s, i }) => {
                            const game = PLAY_GAMES[s.game];
                            const Icon = ICONS[game.icon];
                            const isDone = done.includes(s.id);
                            return (
                                <li key={s.id}>
                                    <button type="button" className={`pl-step${isDone ? ' done' : ''}${s.id === nextId ? ' next' : ''}`} style={{ '--game': game.color }} onClick={() => open(s.id)} aria-label={`${n(i + 1)}. ${t(game.kn, game.en)}${isDone ? t(' (ಮುಗಿದಿದೆ)', ' (done)') : ''}`}>
                                        <span className="pl-step-art"><Icon size={34} aria-hidden="true" />{isDone && <span className="pl-tick"><Check size={16} strokeWidth={4} /></span>}</span>
                                        <span className="pl-step-no">{n(i + 1)}</span>
                                        <span className="pl-step-name">{t(game.kn, game.en)}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                </section>
            ))}

            <p className="pl-grown">{t('ದೊಡ್ಡವರಿಗೆ: ಯಾವ ಮೆಟ್ಟಿಲನ್ನಾದರೂ ಆಡಬಹುದು. ಅಂಕ, ಸಮಯದ ಒತ್ತಡ ಇಲ್ಲ. ತಪ್ಪಾದರೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು. ಪ್ರಗತಿ ಈ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.', 'For grown-ups: any step can be played in any order. There are no marks or timers, and children can always try again. Progress stays on this device.')}</p>
        </div>
    );
};

export default Play;
