import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Landmark, Crown, MapPin, ScrollText, ArrowRight } from 'lucide-react';
import { ERAS, HISTORY, SOURCES, periodOf } from '../data/history';
import { districtBySlug } from '../data/districts';
import { useLang } from '../lib/i18n';
import { digits } from '../lib/digits';
import PageHeader from '../components/PageHeader';
import { Photo, PhotoCredits } from '../components/Photo';
import './Encyclopedia.css';
import './Timeline.css';

const KINGDOMS = HISTORY.filter((e) => e.span);
const FROM = 300;
const TO = 2000;
const at = (year) => `${((year - FROM) / (TO - FROM)) * 100}%`;

/** Which era is on screen, for the side menu. */
const useCurrentEra = () => {
    const [current, setCurrent] = useState(ERAS[0].id);
    useEffect(() => {
        const find = () => {
            const line = window.innerHeight * 0.35;
            const past = ERAS.filter((e) => document.getElementById(e.id)?.getBoundingClientRect().top < line);
            setCurrent((past[past.length - 1] || ERAS[0]).id);
        };
        find();
        window.addEventListener('scroll', find, { passive: true });
        return () => window.removeEventListener('scroll', find);
    }, []);
    return current;
};

const Timeline = () => {
    const { t, lang } = useLang();
    const n = (pair) => digits(t(...pair), lang);
    const current = useCurrentEra();
    const [wide] = useState(() => window.matchMedia('(min-width: 641px)').matches);   // phones start with the dates folded
    const { hash } = useLocation();

    // Arriving from search with a kingdom in the address
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, [hash]);

    return (
        <div className="animate-in">
            <PageHeader icon={ScrollText} title={t('ಕರ್ನಾಟಕದ ಇತಿಹಾಸ', 'History of Karnataka')} subtitle={t('ಶಿಲಾಯುಗದಿಂದ ಇಂದಿನವರೆಗೆ, ಐದು ಕಾಲಘಟ್ಟಗಳಲ್ಲಿ', 'From the Stone Age to today, in five eras')} wide={1112} />
            <div className="ec-body tl-page">
                <section>
                    <h2 className="ec-h2">{t('ಯಾರು ಯಾವಾಗ ಆಳಿದರು?', 'Who ruled when?')}</h2>
                    <p className="tl-lead">{t('ಒಂದೇ ಕಾಲದಲ್ಲಿ ಹಲವು ರಾಜವಂಶಗಳು ಬೇರೆ ಬೇರೆ ಭಾಗಗಳನ್ನು ಆಳುತ್ತಿದ್ದವು. ಹೆಸರು ಒತ್ತಿ ವಿವರ ಓದಿ.', 'Several dynasties often ruled different regions at the same time. Press a name to read about it.')}</p>
                    <div className="tl-chart">
                        <div className="tl-axis" aria-hidden="true">
                            <span>{[400, 800, 1200, 1600, 2000].map((y) => <i key={y} style={{ left: at(y) }}>{digits(y, lang)}</i>)}</span>
                        </div>
                        <ul>
                            {KINGDOMS.map((e) => (
                                <li key={e.id}>
                                    <a href={`#${e.id}`}>
                                        <span className="tl-name">{t(...e.name)}</span>
                                        <span className="tl-track" aria-hidden="true"><span style={{ left: at(e.span[0]), right: `calc(100% - ${at(e.span[1])})` }} /></span>
                                        <span className="tl-years">{n(periodOf(e))}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <div className="tl-layout">
                    <nav className="tl-nav" aria-label={t('ಕಾಲಘಟ್ಟಗಳು', 'Eras')}>
                        {ERAS.map((e) => (
                            <a key={e.id} href={`#${e.id}`} aria-current={current === e.id ? 'true' : undefined}>
                                {t(...e.name)}<small>{n(e.period)}</small>
                            </a>
                        ))}
                    </nav>

                    <div className="tl-main">
                        {ERAS.map((era) => (
                            <section key={era.id} id={era.id} className="tl-era">
                                <h2>{t(...era.name)} <small>{n(era.period)}</small></h2>
                                <ol>
                                    {era.entries.map((e) => (
                                        <li key={e.id} id={e.id} className={e.photo ? '' : 'tl-no-photo'}>
                                            <div className="tl-text">
                                                <span className="tl-period">{n(periodOf(e))}</span>
                                                <h3>{t(...e.name)}</h3>
                                                <p>{n(e.text)}</p>
                                                {(e.capital || e.ruler) && (
                                                    <p className="tl-meta">
                                                        {e.capital && <span><Landmark size={14} aria-hidden="true" /> {t('ಕೇಂದ್ರ', 'Seat')}: <b>{t(...e.capital)}</b></span>}
                                                        {e.ruler && <span><Crown size={14} aria-hidden="true" /> {t('ಪ್ರಮುಖರು', 'Key ruler')}: <b>{t(...e.ruler)}</b></span>}
                                                    </p>
                                                )}
                                            </div>
                                            {e.photo && <Photo id={e.photo} className={`tl-photo ${e.photo.startsWith('p-') ? 'tl-face' : ''}`} />}
                                            <details className="tl-dates" open={wide}>
                                            <summary>{t('ಮುಖ್ಯ ಘಟನೆಗಳು', 'Key events')} ({digits(e.events.length, lang)})</summary>
                                            <dl>
                                                {e.events.map(([when, what]) => (
                                                    <div key={when[1]}><dt>{n(when)}</dt><dd>{n(what)}</dd></div>
                                                ))}
                                            </dl>
                                            </details>
                                            {e.districts.length > 0 && (
                                                <p className="tl-places">
                                                    <MapPin size={14} aria-hidden="true" /> {t('ಇಂದಿನ ಜಿಲ್ಲೆ', 'District today')}:{' '}
                                                    {e.districts.map((slug) => <Link key={slug} to={`/districts/${slug}`}>{t(districtBySlug(slug).name, districtBySlug(slug).nameEn)}</Link>)}
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ol>
                            </section>
                        ))}

                        <div className="tl-notes">
                            <p>{t('‘ಸು.’ ಎಂದರೆ ಸುಮಾರು. ಹಳೆಯ ಕಾಲದ ವರ್ಷಗಳ ಬಗ್ಗೆ ಇತಿಹಾಸಕಾರರಲ್ಲಿ ಭಿನ್ನ ಅಭಿಪ್ರಾಯಗಳಿವೆ.', '“c.” means about. Historians differ on many of the early dates.')}</p>
                            <p>{t('ಹೆಚ್ಚಿನ ಓದಿಗೆ', 'Further reading')}: {SOURCES.map(([name, url]) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}</p>
                            <PhotoCredits ids={HISTORY.map((e) => e.photo).filter(Boolean)} />
                        </div>
                        <Link to="/karnataka/culture?s=personalities" className="btn btn-secondary ec-more">{t('ಪ್ರಸಿದ್ಧ ವ್ಯಕ್ತಿಗಳನ್ನು ನೋಡಿ', 'Meet the notable people')} <ArrowRight size={16} aria-hidden="true" /></Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Timeline;
