import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    BookOpen, Smile, GraduationCap, WifiOff, Flame, ArrowRight, Award, Blocks, CheckCircle2, Circle,
    ShieldCheck, Code2, CircleHelp, Languages, Compass, Shapes, Trophy, Link2,
} from 'lucide-react';
import CodeEditor from '../components/CodeEditor';
import GitHubStar, { REPO_URL, GitHubMark } from '../components/GitHubStar';
import KarnatakaCard from '../components/KarnatakaCard';
import { PhotoCredits } from '../components/Photo';
import { KARNATAKA_SECTIONS } from '../data/karnatakaSections';
import KannadaLexer from '../lib/js/interpreter/lexer.js';
import { PLAIN_BUILTIN_NAMES } from '../lib/js/interpreter/extras.js';
import { LESSONS } from '../data/lessons.js';
import { EXAMPLES } from '../data/examples.js';
import { TURTLE_LEVELS } from '../data/turtleLevels.js';
import { useLang } from '../lib/i18n';
import Welcome from '../components/Welcome';
import { readProgress, BADGES } from '../lib/progress';
import './Home.css';

// section, photo
const HOME_KARNATAKA = [['culture', 'w-hampi'], ['districts', 'd-mysuru'], ['economy', 'd-chikkamagaluru'], ['services', 'd-bengaluru-urban']]
    .map(([id, photo]) => ({ section: KARNATAKA_SECTIONS.find((s) => s.id === id), photo }));

const lexer = new KannadaLexer();
// Kannada digits for any number (including 0)
const KN_DIGITS = ['೦', '೧', '೨', '೩', '೪', '೫', '೬', '೭', '೮', '೯'];
const kn = (n) => String(n).replace(/[0-9]/g, (d) => KN_DIGITS[d]);

// Counted from the real data, so the numbers never go stale.
const CONTROL = new Set(['IF', 'ELSE', 'WHILE', 'FOR', 'FROM', 'TO', 'FUNCTION', 'RETURN',
    'TRUE', 'FALSE', 'AND', 'OR', 'NOT', 'BREAK', 'CONTINUE']);
const FUNCTION_COUNT = new Set(Object.values(lexer.keywords).filter((t) => !CONTROL.has(t))).size + PLAIN_BUILTIN_NAMES.length;

const STATS = [
    { n: Object.keys(LESSONS).length, label: 'ಪಾಠಗಳು', sub: 'Lessons' },
    { n: FUNCTION_COUNT, label: 'ಕಾರ್ಯಗಳು', sub: 'Built-in functions' },
    { n: TURTLE_LEVELS.length, label: 'ಮಕ್ಕಳ ಹಂತಗಳು', sub: 'Kids levels' },
    { n: EXAMPLES.length, label: 'ಉದಾಹರಣೆಗಳು', sub: 'Examples' },
];

// The same program twice, to show the idea at a glance
const Compare = ({ t }) => (
    <div className="home-compare">
        <figure>
            <figcaption>{t('ಬೇರೆ ಭಾಷೆಯಲ್ಲಿ (Python)', 'In another language (Python)')}</figcaption>
            <pre lang="en">{'for i in range(3):\n    print("Hello")'}</pre>
        </figure>
        <ArrowRight size={22} aria-hidden="true" />
        <figure className="home-compare-kn">
            <figcaption>{t('ಕನ್ನಡ ಲಿಪಿಯಲ್ಲಿ', 'In K-Lipi')}</figcaption>
            <pre className="hl-theme-auto" lang="kn">
                <span className="hl-kw">ಪುನರಾವರ್ತನೆ</span> ನ <span className="hl-num">೧</span> <span className="hl-kw">ರಿಂದ</span> <span className="hl-num">೩</span> <span className="hl-kw">ವರೆಗೆ</span>:{'\n    '}
                <span className="hl-fn">ಮುದ್ರಿಸು</span>(<span className="hl-str">"ನಮಸ್ಕಾರ"</span>)
            </pre>
        </figure>
    </div>
);

// Inside the tiles: the lessons to do next, and a turtle drawing
const LessonArt = ({ t, num, done }) => {
    const all = Object.values(LESSONS);
    const from = Math.min(Math.max(all.findIndex((l) => !done.includes(l.id)), 0), all.length - 4);
    return (
        <ul className="bento-lessons">
            {all.slice(from, from + 4).map((l) => {
                const [kn, en] = l.title.split(' - ');
                const Mark = done.includes(l.id) ? CheckCircle2 : Circle;
                return <li key={l.id} className={done.includes(l.id) ? 'done' : undefined}><Mark size={17} aria-hidden="true" /> <b>{num(l.id)}</b> {t(kn, en || kn)}</li>;
            })}
        </ul>
    );
};
const StarArt = () => (
    <svg className="bento-star" viewBox="-110 -110 220 220" aria-hidden="true">
        <polyline points="-75,-25 75,-25 -46,63 0,-80 46,63 -75,-25" fill="none" stroke="#FFC800" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
        <g transform="translate(-75,-25) rotate(-72)">
            <ellipse cx="0" cy="-15" rx="4.5" ry="5.5" fill="#3F8F3A" />
            <ellipse cx="0" cy="0" rx="9" ry="11" fill="#FFD700" stroke="#D71920" strokeWidth="2.2" />
        </g>
    </svg>
);

const FEATURES = [
    {
        to: '/learn', Icon: BookOpen, size: 'lg', art: LessonArt, title: 'ಹಂತ ಹಂತವಾಗಿ ಕಲಿಯಿರಿ', en: 'Learn',
        text: 'ಪಾಠಗಳು, ಉದಾಹರಣೆಗಳು ಮತ್ತು ಕಾರ್ಯಗಳ ಉಲ್ಲೇಖ ಒಂದೇ ಕಡೆ. ಎಲ್ಲಾ ಪಾಠ ಮುಗಿಸಿದಾಗ ಪ್ರಮಾಣಪತ್ರ.',
        textEn: 'Lessons, examples and the function reference in one place. A certificate when you finish.',
        tags: [{ Icon: Award, t: 'ಪ್ರಮಾಣಪತ್ರ', en: 'Certificate' }],
    },
    {
        to: '/kids', Icon: Smile, size: 'tall', art: StarArt, title: 'ಮಕ್ಕಳ ಕೋಡ್ ಲೋಕ', en: 'Kids zone',
        text: `ಆಮೆ ಚಿತ್ರ, ಕನ್ನಡ ಬ್ಲಾಕ್ ಕೋಡಿಂಗ್ ಮತ್ತು ${kn(TURTLE_LEVELS.length)} ಆಟದ ಹಂತಗಳು. ತರಗತಿ ೩ ರಿಂದ ೮.`,
        textEn: `Turtle drawing, Kannada block coding and ${TURTLE_LEVELS.length} game levels. Classes 3 to 8.`,
        tags: [{ Icon: Blocks, t: 'ಬ್ಲಾಕ್‌ಗಳು', en: 'Blocks' }],
    },
    {
        to: '/play', Icon: Shapes, size: 'sm', title: 'ಆಡುತ್ತಾ ಕಲಿ', en: 'Play and learn',
        text: 'ಓದಲು ಕಲಿಯುವ ಮಕ್ಕಳಿಗೆ, ಟೈಪಿಂಗ್ ಇಲ್ಲದ ೫ ಆಟಗಳು. ತರಗತಿ ೧ ರಿಂದ ೩.',
        textEn: 'Five tap-only games for early readers. Classes 1 to 3.',
        tags: [],
    },
    {
        to: '/challenge', Icon: Flame, size: 'sm', title: 'ಇಂದಿನ ಸವಾಲು', en: 'Daily challenge',
        text: 'ದಿನಕ್ಕೆ ಒಂದು ಪುಟ್ಟ ಒಗಟು. ಐದು ನಿಮಿಷ ಸಾಕು.',
        textEn: 'One small puzzle a day. Five minutes is enough.',
        tags: [],
    },
    {
        to: '/teachers', Icon: GraduationCap, size: 'wide', title: 'ಶಿಕ್ಷಕರಿಗೆ', en: 'Teachers',
        text: 'ತರಗತಿವಾರು ಪಥ, ಪಾಠ ಯೋಜನೆ, ವರ್ಕ್‌ಶೀಟ್, ಕಾರ್ಯ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ತರಗತಿ ಫಲಿತಾಂಶ.',
        textEn: 'Class-wise paths, lesson plans, worksheets, assignment links and class results.',
        tags: [{ Icon: Languages, t: 'NEP 2020', en: 'NEP 2020' }, { Icon: Link2, t: 'ಕಾರ್ಯ ಲಿಂಕ್', en: 'Assignments' }],
    },
    {
        to: '/privacy', Icon: WifiOff, size: 'wide', title: 'ಆಫ್‌ಲೈನ್ ಮತ್ತು ಸುರಕ್ಷಿತ', en: 'Offline & private',
        text: 'ಆ್ಯಪ್ ಸ್ಥಾಪಿಸಿ, ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೋಡ್ ಮಾಡಿ. ಲಾಗಿನ್ ಇಲ್ಲ, ಜಾಹೀರಾತು ಇಲ್ಲ.',
        textEn: 'Install the app and code without internet. No login, no ads.',
        tags: [{ Icon: ShieldCheck, t: 'ಲಾಗಿನ್ ಇಲ್ಲ', en: 'No login' }],
    },
];

const Home = () => {
    const { t, lang } = useLang();
    const num = (n) => (lang === 'en' ? String(n) : kn(n));
    const progress = readProgress();
    const badgeCount = BADGES.filter((b) => b.test(progress)).length;
    const [tour, setTour] = useState(false);

    return (
        <div className="home-page animate-in">
            {tour && <Welcome onClose={() => setTour(false)} />}
            {/* What this is in one line, then the editor itself */}
            <section className="home-editor-lead">
                <div className="home-hero">
                    <div>
                        <span className="home-eyebrow">{t('ಕರ್ನಾಟಕದ ಮೊದಲ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ', "Karnataka's first programming language")}</span>
                        <h1>{t('ಕನ್ನಡದಲ್ಲೇ ಕೋಡ್ ಮಾಡಿ', 'Write code in Kannada')}</h1>
                        <p>{t('ಕೆಳಗಿನ ಕೋಡ್ ಬದಲಿಸಿ, ರನ್ ಮಾಡಿ ಒತ್ತಿ. ಉಚಿತ, ಲಾಗಿನ್ ಬೇಡ.', 'Change the code below and press Run. Free, no login.')}</p>
                    </div>
                    <div className="home-hero-actions">
                        <NavLink to="/learn" className="btn btn-primary"><BookOpen size={17} /> {t('ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸಿ', 'Start learning')}</NavLink>
                        {badgeCount > 0
                            ? <NavLink to="/progress" className="btn btn-secondary"><Trophy size={17} /> {t(`ನನ್ನ ಕಲಿಕೆ: ${kn(badgeCount)} ಬ್ಯಾಡ್ಜ್`, `My learning: ${badgeCount} badge${badgeCount > 1 ? 's' : ''}`)}</NavLink>
                            : <button type="button" className="btn btn-secondary" onClick={() => setTour(true)}><CircleHelp size={17} /> {t('ಹೇಗೆ ಬಳಸುವುದು?', 'How it works')}</button>}
                    </div>
                </div>
                <CodeEditor autoDemo={true} />
            </section>

            {/* What K-Lipi is */}
            <section className="home-section home-intro reveal">
                <span className="home-eyebrow"><Code2 size={14} /> {t('ಕನ್ನಡ ಲಿಪಿ ಎಂದರೇನು?', 'What is K-Lipi?')}</span>
                <h2 className="home-h2">{t('ಮೊದಲು ತರ್ಕ ಕಲಿಯಿರಿ, ಇಂಗ್ಲಿಷ್ ಅಲ್ಲ', 'Learn logic first, not English')}</h2>
                <p className="home-lead">{t('ಕನ್ನಡ ಅಕ್ಷರ, ಅಂಕಿ ಮತ್ತು ಪದಗಳಲ್ಲೇ ಬರೆಯುವ ನಿಜವಾದ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ. ಇಲ್ಲಿ ಕಲಿತ ತರ್ಕ ಯಾವ ಭಾಷೆಯಲ್ಲೂ ಕೆಲಸಕ್ಕೆ ಬರುತ್ತದೆ.', 'A real programming language written in Kannada letters, numbers and words. The logic you learn here works in any language.')}</p>
                <Compare t={t} />

                <dl className="home-stats">
                    {STATS.map((s) => (
                        <div key={s.sub} className="home-stat">
                            <dt className="home-stat-value">{num(s.n)}</dt>
                            <dd className="home-stat-label">{t(s.label, s.sub)}{lang !== 'en' && <span>{s.sub}</span>}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* Feature tiles (bento grid) */}
            <section className="home-section reveal">
                <div className="home-features bento">
                    {FEATURES.map(({ to, Icon, size, art: Art, title, en, text, textEn, tags }) => (
                        <NavLink key={to} to={to} className={`home-feature bento-${size}`}>
                            <span className="home-feature-icon"><Icon size={22} /></span>
                            <h3>{t(title, en)}{lang !== 'en' && <span>{en}</span>}</h3>
                            <p>{t(text, textEn)}</p>
                            {Art && <Art t={t} num={num} done={progress.lessons} />}
                            <div className="home-feature-foot">
                                {tags.map(({ Icon: T, t: tag, en: tagEn }) => <span key={tag} className="home-tag"><T size={13} /> {t(tag, tagEn)}</span>)}
                                <ArrowRight size={16} className="home-feature-arrow" />
                            </div>
                        </NavLink>
                    ))}
                </div>
            </section>

            {/* Karnataka section, so visitors see what it holds */}
            <section className="home-section home-karnataka reveal">
                <div className="home-karnataka-head">
                    <div>
                        <span className="home-eyebrow"><Compass size={14} /> {t('ನಮ್ಮ ಕರ್ನಾಟಕ', 'Our Karnataka')}</span>
                        <h2 className="home-h2">{t('ನಾಡಿನ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ', 'Get to know the state')}</h2>
                        <p className="home-karnataka-sub">{t('ಇತಿಹಾಸ, ಜಿಲ್ಲೆಗಳ ನಕ್ಷೆ, ಉದ್ಯಮಗಳು, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಸೇವೆಗಳು.', 'History, a district map, industries, government schemes and services.')}</p>
                    </div>
                    <NavLink to="/karnataka" className="btn btn-secondary">
                        {t(`ಎಲ್ಲಾ ${kn(KARNATAKA_SECTIONS.length)} ವಿಭಾಗಗಳು`, `All ${KARNATAKA_SECTIONS.length} sections`)} <ArrowRight size={16} />
                    </NavLink>
                </div>
                <div className="kc-grid home-karnataka-grid">
                    {HOME_KARNATAKA.map(({ section, photo }) => <KarnatakaCard key={section.id} section={section} photo={photo} />)}
                </div>
                <PhotoCredits ids={HOME_KARNATAKA.map((k) => k.photo)} />
            </section>

            {/* Open source */}
            <section className="home-section reveal">
                <div className="home-oss">
                    <div className="home-oss-text">
                        <span className="home-eyebrow"><GitHubMark size={14} /> {t('ಮುಕ್ತ ಮೂಲ · Open source', 'Open source')}</span>
                        <h2 className="home-h2">{t('ಉಚಿತ, ಮುಕ್ತ ಮೂಲ, ಕರ್ನಾಟಕದ ಶಾಲೆಗಳಿಗಾಗಿ', "Free and open source, for Karnataka's schools")}</h2>
                        <p>
                            {t('ಕನ್ನಡ ಲಿಪಿಯ ಸಂಪೂರ್ಣ ಕೋಡ್ GitHub ನಲ್ಲಿ MIT ಪರವಾನಗಿಯಡಿ ಲಭ್ಯ. ಡೆವಲಪರ್‌ಗಳು, ಶಿಕ್ಷಕರು ಮತ್ತು ಕನ್ನಡ ಪ್ರೇಮಿಗಳು ಪಾಠ, ಉದಾಹರಣೆ ಅಥವಾ ಕೋಡ್ ಮೂಲಕ ಕೊಡುಗೆ ನೀಡಬಹುದು.',
                                'All of K-Lipi\'s code is on GitHub under the MIT licence. Developers, teachers and Kannada lovers can contribute lessons, examples or code.')}
                        </p>
                        <p className="home-oss-by">
                            <a href="https://www.visionone7.in" target="_blank" rel="noopener noreferrer">VisionOne7</a> {t('ಯೋಜನೆ', 'project')}
                        </p>
                    </div>
                    <div className="home-oss-actions">
                        <GitHubStar />
                        <a className="btn btn-secondary" href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer">
                            {t('ಕೊಡುಗೆ ನೀಡಿ', 'Contribute')} <ArrowRight size={16} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
