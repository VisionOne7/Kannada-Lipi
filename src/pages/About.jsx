import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Rocket, Eye, Gem, GitFork, ChevronDown, Info, MapPin, ArrowRight, Play, TriangleAlert,
    ShieldCheck, Accessibility, BookOpen, Database, Printer, Footprints, Plus, Sparkles, Wrench,
} from 'lucide-react';
import GitHubStar, { REPO_URL, GitHubMark } from '../components/GitHubStar';
import { LESSONS } from '../data/lessons';
import { EXAMPLES } from '../data/examples';
import { TURTLE_LEVELS } from '../data/turtleLevels';
import { SERVICES } from '../data/services';
import { RELEASES } from '../data/releases';
import { highlight } from '../lib/js/highlight.js';
import { useLang } from '../lib/i18n';
import { digits } from '../lib/digits';
import '../components/HighlightedTextarea.css';
import './Encyclopedia.css';
import './About.css';

// A real program and its real output
const SAMPLE = `ನದಿಗಳು = ["ಕಾವೇರಿ", "ಕೃಷ್ಣಾ", "ಶರಾವತಿ"]

ಪ್ರತಿ ನದಿ ನದಿಗಳು ಒಳಗೆ:
    ಮುದ್ರಿಸು("ನಮಸ್ಕಾರ" ನದಿ)`;
const SAMPLE_OUTPUT = ['ನಮಸ್ಕಾರ ಕಾವೇರಿ', 'ನಮಸ್ಕಾರ ಕೃಷ್ಣಾ', 'ನಮಸ್ಕಾರ ಶರಾವತಿ'];

// What the site holds, counted from the data itself
const INSIDE = [
    ['/learn', Object.keys(LESSONS).length, 'ಪಾಠಗಳು', 'lessons'],
    ['/learn?tab=examples', EXAMPLES.length, 'ಉದಾಹರಣೆಗಳು', 'examples'],
    ['/play', 15, 'ಚಿಕ್ಕ ಮಕ್ಕಳ ಮೆಟ್ಟಿಲುಗಳು', 'steps for young children'],
    ['/kids', TURTLE_LEVELS.length, 'ಮಕ್ಕಳ ಹಂತಗಳು', 'kids levels'],
    ['/districts', 31, 'ಜಿಲ್ಲೆಗಳ ಪುಟಗಳು', 'district pages'],
    ['/services', SERVICES.length, 'ಯೋಜನೆ ಮತ್ತು ಸೇವೆಗಳು', 'schemes and services'],
];

const VALUES = [
    [Rocket, 'ಉದ್ದೇಶ', 'Mission', 'ಕನ್ನಡದಲ್ಲಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಕಲಿಯುವುದನ್ನು ಸುಲಭ ಮಾಡುವುದು, ಭಾಷೆಯ ಅಡ್ಡಿಯನ್ನು ತೆಗೆಯುವುದು.', 'Make programming easy to learn in Kannada, and take away the language barrier.'],
    [Eye, 'ಕನಸು', 'Vision', 'ಪ್ರತಿಯೊಬ್ಬ ಕನ್ನಡಿಗರೂ ತಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲೇ ಕೋಡಿಂಗ್ ಕಲಿಯಬಲ್ಲ ಕರ್ನಾಟಕ.', 'A Karnataka where every Kannadiga can learn to code in their mother tongue.'],
    [Gem, 'ಮೌಲ್ಯಗಳು', 'Values', 'ಸರಳವಾಗಿರಬೇಕು, ಸುಲಭವಾಗಿರಬೇಕು, ಎಲ್ಲರಿಗೂ ಸಿಗಬೇಕು.', 'Keep it simple, keep it easy, and keep it open to everyone.'],
];

const FUTURE_PLANS = [
    [Footprints, 'ಹಂತ ಹಂತ ರನ್', 'Step-by-step run', 'ಒಂದೊಂದೇ ಸಾಲು ರನ್ ಮಾಡಿ, ವೇರಿಯಬಲ್‌ಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ', 'Run one line at a time and watch the variables change'],
    [BookOpen, 'ಇನ್ನಷ್ಟು ಪಾಠಗಳು', 'More lessons', 'ಕಾರ್ಯಗಳು, ಪುನರಾವರ್ತಿತ ಕರೆ ಮತ್ತು ಸಣ್ಣ ಯೋಜನೆಗಳು', 'Functions, recursion and small projects'],
    [Database, 'ಇನ್ನಷ್ಟು ಕರ್ನಾಟಕ ದತ್ತಾಂಶ', 'More Karnataka data', 'ಮಳೆ, ಬೆಳೆ ಮತ್ತು ನದಿಗಳ ನಿಜವಾದ ಮಾಹಿತಿ', 'Rainfall, crops and rivers to use in programs'],
    [Accessibility, 'ಪ್ರವೇಶಸಾಧ್ಯತೆ', 'Accessibility', 'ಸ್ಕ್ರೀನ್ ರೀಡರ್ ಮತ್ತು ಕೀಬೋರ್ಡ್ ಮಾತ್ರ ಬಳಸುವವರಿಗೆ ಪೂರ್ಣ ಬೆಂಬಲ', 'Full support for screen readers and keyboard-only use'],
    [Printer, 'ಕೆಲಸದ ಹಾಳೆ PDF', 'Worksheet PDFs', 'ಕಂಪ್ಯೂಟರ್ ಕಡಿಮೆ ಇರುವ ಶಾಲೆಗಳಿಗೆ ತರಗತಿವಾರು ಮುದ್ರಣ ಪುಸ್ತಕ', 'Printable class-wise books for schools with few computers'],
    [ShieldCheck, 'ಸ್ವಯಂಚಾಲಿತ ಪರೀಕ್ಷೆಗಳು', 'Automatic tests', 'ಪ್ರತಿ ಬದಲಾವಣೆಯಲ್ಲೂ ಭಾಷೆ ಮತ್ತು ಪುಟಗಳ ಪರೀಕ್ಷೆ', 'The language and pages tested on every change'],
];

const SOURCES = [
    ['ಜನಸಂಖ್ಯೆ, ಸಾಕ್ಷರತೆ, ವಿಸ್ತೀರ್ಣ', 'Population, literacy, area', 'ಭಾರತ ಜನಗಣತಿ ೨೦೧೧', 'Census of India 2011', 'https://censusindia.gov.in/'],
    ['ಜಿಲ್ಲೆ ಮತ್ತು ತಾಲ್ಲೂಕು ಆರ್ಥಿಕ ಉತ್ಪನ್ನ', 'District and taluk output', 'data.gov.in, ೨೦೧೯-೨೦', 'data.gov.in, 2019-20', 'https://data.gov.in/'],
    ['ಜಿಲ್ಲೆಗಳ ನಕ್ಷೆ', 'District map', 'india-maps-data', 'india-maps-data', 'https://github.com/udit-001/india-maps-data'],
    ['ಚಿತ್ರಗಳು', 'Photos', 'ವಿಕಿಮೀಡಿಯಾ ಕಾಮನ್ಸ್; ಛಾಯಾಗ್ರಾಹಕರ ಹೆಸರು ಚಿತ್ರದ ಬಳಿ ಇದೆ', 'Wikimedia Commons; photographers are named beside each photo', 'https://commons.wikimedia.org/'],
    ['ಹೆಚ್ಚಿನ ಓದು', 'Further reading', 'ಕನ್ನಡ ವಿಕಿಪೀಡಿಯ', 'Kannada Wikipedia', 'https://kn.wikipedia.org/'],
];

const MONTHS_KN = ['ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const KINDS = [
    ['added', Plus, 'ಹೊಸದು', 'New'],
    ['improved', Sparkles, 'ಸುಧಾರಣೆ', 'Improved'],
    ['fixed', Wrench, 'ಸರಿಪಡಿಕೆ', 'Fixed'],
];
const RECENT = 3; // older releases sit behind one button

const Release = ({ release, latest }) => {
    const { t, lang } = useLang();
    const [year, month] = release.date;
    const count = KINDS.reduce((n, [k]) => n + (release[k]?.length || 0), 0);
    return (
        <li className={latest ? 'latest' : ''}>
            <details open={latest}>
                <summary>
                    <b>{release.version}</b>
                    {latest && <span className="ab-badge">{t('ಇತ್ತೀಚಿನ', 'Latest')}</span>}
                    <span className="ab-when">{t(`${MONTHS_KN[month - 1]} ${digits(year, 'kn')}`, `${MONTHS_EN[month - 1]} ${year}`)}<i> · {t(`${digits(count, lang)} ಬದಲಾವಣೆಗಳು`, `${count} changes`)}</i></span>
                    <ChevronDown size={18} aria-hidden="true" />
                </summary>
                {KINDS.filter(([k]) => release[k]).map(([k, Icon, kn, en]) => (
                    <div key={k} className={`ab-changes ${k}`}>
                        <h4><Icon size={14} aria-hidden="true" /> {t(kn, en)}</h4>
                        <ul lang="kn">{release[k].map((text) => <li key={text}>{text}</li>)}</ul>
                    </div>
                ))}
            </details>
        </li>
    );
};

const About = () => {
    const { t, lang } = useLang();
    const [showOlder, setShowOlder] = useState(false);
    const older = RELEASES.length - RECENT;

    return (
        <div className="about-page animate-in">
            <header className="ab-hero">
                <div className="ab-hero-in">
                    <div className="ab-hero-text">
                        <p className="ab-eyebrow">{t('ನಮ್ಮ ಬಗ್ಗೆ', 'About us')}</p>
                        <h1>{t('ಕೋಡಿಂಗ್ ಕಲಿಯಲು ಇಂಗ್ಲಿಷ್ ಅಡ್ಡಿಯಾಗಬಾರದು', 'English should not stand between you and code')}</h1>
                        <p>{t('ಕನ್ನಡ ಲಿಪಿ ಕನ್ನಡದಲ್ಲೇ ಬರೆಯುವ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ. ಜೊತೆಗೆ ಪಾಠಗಳು, ಮಕ್ಕಳ ಆಟಗಳು ಮತ್ತು ಕರ್ನಾಟಕದ ವಿಶ್ವಕೋಶ. ಎಲ್ಲವೂ ಉಚಿತ, ಲಾಗಿನ್ ಬೇಡ.', 'K-Lipi is a programming language you write in Kannada, with lessons, games for children and an encyclopedia of Karnataka. All free, no login.')}</p>
                        <div className="ab-actions">
                            <Link to="/learn" className="btn btn-primary"><BookOpen size={17} aria-hidden="true" /> {t('ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸಿ', 'Start learning')}</Link>
                            <GitHubStar />
                        </div>
                    </div>
                    <figure className="ab-code">
                        <pre className="hl-theme-auto" lang="kn" dangerouslySetInnerHTML={{ __html: highlight(SAMPLE) }} />
                        <figcaption>
                            <span className="ab-code-label"><Play size={13} aria-hidden="true" /> {t('ಫಲಿತಾಂಶ', 'Output')}</span>
                            <samp lang="kn">{SAMPLE_OUTPUT.map((line) => <span key={line}>{line}</span>)}</samp>
                        </figcaption>
                    </figure>
                </div>
            </header>

            <div className="ab-body">
                <nav className="ab-inside" aria-label={t('ಇಲ್ಲಿ ಏನಿದೆ', "What's inside")}>
                    {INSIDE.map(([to, n, kn, en]) => <Link key={to} to={to}><b>{digits(n, lang)}</b><span>{t(kn, en)}</span></Link>)}
                </nav>

                <section>
                    <h2>{t('ಏಕೆ ಮಾಡಿದೆವು?', 'Why we made it')}</h2>
                    <div className="ab-values">
                        {VALUES.map(([Icon, kn, en, desc, descEn]) => (
                            <div key={en}>
                                <Icon size={22} aria-hidden="true" />
                                <h3>{t(kn, en)}</h3>
                                <p>{t(desc, descEn)}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>{t('ಯಾರು ಮಾಡುತ್ತಾರೆ?', 'Who makes it')}</h2>
                    <div className="ab-makers">
                        <article>
                            <img src="/images/visionone7.png" alt="" width="52" height="52" />
                            <div>
                                <h3>VisionOne7</h3>
                                <p className="ab-place"><MapPin size={14} aria-hidden="true" /> {t('ಸಾಫ್ಟ್‌ವೇರ್ ಸ್ಟುಡಿಯೋ, ಬಾಗಲಕೋಟೆ', 'Software studio, Bagalkote')}</p>
                                <p>{t('ಕನ್ನಡ ಲಿಪಿಯನ್ನು VisionOne7 ನಿರ್ಮಿಸಿ ನಿರ್ವಹಿಸುತ್ತದೆ. ಇದು ಕರ್ನಾಟಕದ ಶಾಲೆಗಳಿಗೆ ನಮ್ಮ ಉಚಿತ ಕೊಡುಗೆ.', "VisionOne7 builds and runs K-Lipi. It is our free gift to Karnataka's schools.")}</p>
                                <a className="ab-link" href="https://www.visionone7.in" target="_blank" rel="noopener noreferrer">visionone7.in <ArrowRight size={14} aria-hidden="true" /></a>
                            </div>
                        </article>
                        <article>
                            <span className="ab-gh"><GitHubMark size={28} /></span>
                            <div>
                                <h3>{t('ಮತ್ತು ನೀವು', 'And you')}</h3>
                                <p className="ab-place"><GitFork size={14} aria-hidden="true" /> {t('ಮುಕ್ತ ಮೂಲ, MIT ಪರವಾನಗಿ', 'Open source, MIT license')}</p>
                                <p>{t('ಡೆವಲಪರ್, ಶಿಕ್ಷಕ ಅಥವಾ ಕನ್ನಡ ಪ್ರೇಮಿ, ಯಾರು ಬೇಕಾದರೂ ಕೊಡುಗೆ ನೀಡಬಹುದು.', 'Developers, teachers and lovers of Kannada can all contribute.')}</p>
                                <a className="ab-link" href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer">{t('ಕೊಡುಗೆ ನೀಡುವುದು ಹೇಗೆ', 'How to contribute')} <ArrowRight size={14} aria-hidden="true" /></a>
                            </div>
                        </article>
                    </div>
                </section>

                <div className="ab-split">
                    <section id="changelog">
                        <h2>{t('ಹೊಸದೇನಿದೆ?', "What's new")}</h2>
                        {lang === 'en' && <p className="ab-hint"><Info size={14} aria-hidden="true" /> Release notes are written in Kannada.</p>}
                        <ol className="ab-releases">
                            {(showOlder ? RELEASES : RELEASES.slice(0, RECENT)).map((r, i) => <Release key={r.version} release={r} latest={i === 0} />)}
                        </ol>
                        {!showOlder && (
                            <button type="button" className="btn btn-secondary ab-older" onClick={() => setShowOlder(true)}>
                                {t(`ಹಿಂದಿನ ${digits(older, 'kn')} ಆವೃತ್ತಿಗಳು`, `${older} earlier versions`)} <ChevronDown size={16} aria-hidden="true" />
                            </button>
                        )}
                    </section>

                    <section>
                        <h2>{t('ಮುಂದೆ ಬರಲಿರುವುದು', 'Coming next')}</h2>
                        <ul className="ab-next">
                            {FUTURE_PLANS.map(([Icon, kn, en, desc, descEn]) => (
                                <li key={en}>
                                    <span><Icon size={18} aria-hidden="true" /></span>
                                    <div><h3>{t(kn, en)}</h3><p>{t(desc, descEn)}</p></div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <section id="sources">
                    <h2>{t('ಮಾಹಿತಿಯ ಮೂಲಗಳು', 'Our sources')}</h2>
                    <dl className="ab-sources">
                        {SOURCES.map(([kn, en, src, srcEn, url]) => <div key={en}><dt>{t(kn, en)}</dt><dd><a href={url} target="_blank" rel="noopener noreferrer">{t(src, srcEn)}</a></dd></div>)}
                    </dl>
                    <p className="ec-note"><TriangleAlert size={16} aria-hidden="true" /> <span>{t('ಈ ತಾಣ ಕಲಿಕೆಗಾಗಿ ಮಾತ್ರ, ಸರ್ಕಾರದ ಅಧಿಕೃತ ತಾಣವಲ್ಲ. ತಪ್ಪು ಕಂಡರೆ', 'This site is for learning and is not an official government website. If you spot a mistake,')} <a href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer">{t('ನಮಗೆ ತಿಳಿಸಿ', 'tell us')}</a>.</span></p>
                </section>

                <aside className="ab-cta">
                    <p lang="kn">“ಕಲಿಯೋಕೆ ಕೋಟಿ ಭಾಷೆ, ಆಡೋಕೆ ಒಂದೇ ಭಾಷೆ”</p>
                    <Link to="/" className="btn btn-primary"><Rocket size={17} aria-hidden="true" /> {t('ಇಂದೇ ಕೋಡಿಂಗ್ ಆರಂಭಿಸಿ', 'Start coding today')}</Link>
                </aside>
            </div>
        </div>
    );
};

export default About;
