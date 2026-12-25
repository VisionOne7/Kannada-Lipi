import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ScrollText, IndianRupee, MapPin, Landmark, Info, Lightbulb, RefreshCw, ExternalLink, ArrowUpRight, Quote, UserRound } from 'lucide-react';
import data from '../data/karnataka.json';
import { TOPICS } from '../data/karnatakaTopics';
import { districtBySlug, wikiUrl } from '../data/districts';
import { useLang } from '../lib/i18n';
import { digits, splitTitle } from '../lib/digits';
import DataIcon from '../components/DataIcon';
import PageHeader from '../components/PageHeader';
import { Photo, PhotoCredits } from '../components/Photo';
import Wonders from '../components/Wonders';
import './Encyclopedia.css';
import './Karnataka.css';

// Subjects that have a page of their own
const ELSEWHERE = [
    ['/karnataka/timeline', ScrollText, 'ಇತಿಹಾಸ', 'History'],
    ['/districts', MapPin, 'ಜಿಲ್ಲೆಗಳು', 'Districts'],
    ['/economy', IndianRupee, 'ಆರ್ಥಿಕತೆ', 'Economy'],
];

// place key → photo, district page
const PLACES = {
    bengaluru: ['d-bengaluru-urban', 'bengaluru-urban'],
    mysuru: ['d-mysuru', 'mysuru'],
    hampi: ['w-hampi', 'vijayanagara'],
    coorg: ['d-kodagu', 'kodagu'],
    mangaluru: ['d-dakshina-kannada', 'dakshina-kannada'],
    bagalkot: ['d-bagalkote', 'bagalkote'],
    shivamogga: ['w-jog', 'shivamogga'],
    bijapur: ['w-gol-gumbaz', 'vijayapura'],
    udupi: ['d-udupi', 'udupi'],
    hubli: ['d-dharwad', 'dharwad'],
    belur_halebidu: ['w-belur', 'hassan'],
    chitradurga: ['d-chitradurga', 'chitradurga'],
};

// Kannada Wikipedia articles on the people listed
const PEOPLE_WIKI = {
    Basavanna: 'ಬಸವೇಶ್ವರ', 'Akka Mahadevi': 'ಅಕ್ಕಮಹಾದೇವಿ', 'Purandara Dasa': 'ಪುರಂದರದಾಸ', 'Kanaka Dasa': 'ಕನಕದಾಸರು',
    'Tipu Sultan': 'ಟಿಪ್ಪು ಸುಲ್ತಾನ್', 'Kittur Chennamma': 'ಕಿತ್ತೂರು ಚೆನ್ನಮ್ಮ', 'Sir M. Visvesvaraya': 'ಮೋಕ್ಷಗುಂಡಂ ವಿಶ್ವೇಶ್ವರಯ್ಯ',
    'D.R. Bendre': 'ದ.ರಾ.ಬೇಂದ್ರೆ', 'Shivarama Karanth': 'ಶಿವರಾಮ ಕಾರಂತ', Kuvempu: 'ಕುವೆಂಪು', 'Devaraj Urs': 'ಡಿ. ದೇವರಾಜ ಅರಸ್',
    'Dr. Rajkumar': 'ರಾಜ್‌ಕುಮಾರ್', 'C.N.R. Rao': 'ಸಿ. ಎನ್. ಆರ್. ರಾವ್', 'Girish Karnad': 'ಗಿರೀಶ್ ಕಾರ್ನಾಡ್',
    'N.R. Narayana Murthy': 'ಎನ್ ಆರ್ ನಾರಾಯಣಮೂರ್ತಿ', 'Sudha Murty': 'ಸುಧಾ ಮೂರ್ತಿ', 'Prakash Padukone': 'ಪ್ರಕಾಶ್ ಪಡುಕೋಣೆ', 'Anil Kumble': 'ಅನಿಲ್ ಕುಂಬ್ಳೆ',
};

const SYMBOL_EN = { 'ರಾಜ್ಯ ಪ್ರಾಣಿ': 'Elephant', 'ರಾಜ್ಯ ಪಕ್ಷಿ': 'Indian roller', 'ರಾಜ್ಯ ಹೂವು': 'Lotus', 'ರಾಜ್ಯ ಮರ': 'Sandalwood', 'ರಾಜ್ಯ ಚಿಟ್ಟೆ': 'Southern birdwing', 'ರಾಜ್ಯ ನೃತ್ಯ': 'Yakshagana', 'ರಾಜ್ಯ ಗೀತೆ': 'Jaya Bharata Jananiya Tanujate' };

const kn = (text) => digits(text, 'kn');

/** A card built from whichever fields an entry has. */
const Entry = ({ item, facts = [] }) => {
    const { t, lang } = useLang();
    const title = splitTitle(item.name);
    const english = item.english || title.en;
    const rows = facts.filter(([, , value]) => value && (!Array.isArray(value) || value.length));
    return (
        <article className="ec-card">
            <h3>{item.icon && <DataIcon value={item.icon} size={20} />}<span>{t(title.kn, english)}</span></h3>
            {english && <span className="ec-en" lang={lang === 'en' ? 'kn' : 'en'}>{lang === 'en' ? title.kn : english}</span>}
            {rows.length > 0 && (
                <dl>
                    {rows.map(([label, labelEn, value]) => (
                        <React.Fragment key={labelEn}><dt>{t(label, labelEn)}</dt><dd>{kn(Array.isArray(value) ? value.join(', ') : value)}</dd></React.Fragment>
                    ))}
                </dl>
            )}
            {item.desc && <p>{kn(item.desc)}</p>}
        </article>
    );
};

const Cards = ({ items, facts }) => (
    <div className="ec-text-cards" lang="kn">{items.map((x) => <Entry key={x.name} item={x} facts={facts && facts(x)} />)}</div>
);

const Facts = ({ rows }) => (
    <dl className="ec-facts" lang="kn">{rows.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{kn(f.value)}</dd></div>)}</dl>
);

const People = () => {
    const { t } = useLang();
    return (
        <>
            <div className="kp-people">
                {data.personalities.map((p) => (
                    <article key={p.nameEn} className="kp-person">
                        {p.photo ? <Photo id={p.photo} /> : <span className="kp-initial" aria-hidden="true"><UserRound size={38} strokeWidth={1.5} /></span>}
                        <div>
                            <h3>{t(p.name, p.nameEn)}</h3>
                            <p className="kp-years">{kn(p.years)} · {p.field}</p>
                            <p>{kn(p.desc)}</p>
                            <a href={wikiUrl(PEOPLE_WIKI[p.nameEn])} target="_blank" rel="noopener noreferrer">{t('ವಿಕಿಪೀಡಿಯದಲ್ಲಿ ಓದಿ', 'Read on Wikipedia')} <ExternalLink size={12} aria-hidden="true" /></a>
                        </div>
                    </article>
                ))}
            </div>
            <PhotoCredits ids={data.personalities.map((p) => p.photo).filter(Boolean)} />
        </>
    );
};

const About = ({ go }) => {
    const { t } = useLang();
    return (
        <>
            <p className="kp-intro">
                {t(
                    'ಕರ್ನಾಟಕ ದಕ್ಷಿಣ ಭಾರತದ ಒಂದು ರಾಜ್ಯ. ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ದೇಶದ ಆರನೇ ಮತ್ತು ಜನಸಂಖ್ಯೆಯಲ್ಲಿ ಎಂಟನೇ ದೊಡ್ಡ ರಾಜ್ಯ. ಅರಬ್ಬಿ ಸಮುದ್ರದ ಕರಾವಳಿ, ಪಶ್ಚಿಮ ಘಟ್ಟದ ಮಲೆನಾಡು ಮತ್ತು ವಿಶಾಲ ಬಯಲುಸೀಮೆ ಇದರ ಮೂರು ಮುಖಗಳು.',
                    'Karnataka is a state in southern India, the sixth largest in the country by area and the eighth by population. It runs from the Arabian Sea coast over the forested Western Ghats to the wide inland plains.',
                )}
            </p>
            <Photo id="d-bengaluru-urban" credit className="kp-lead-photo" />
            <h2 className="ec-h2">{t('ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿ', 'At a glance')}</h2>
            <Facts rows={[...data.infobox.details.filter((d) => !d.label.startsWith('ರಾಜ್ಯ ')), ...data.fastFacts.filter((f) => !f.label.startsWith('ರಾಜ್ಯ '))]} />
            <h2 className="ec-h2">{t('ಪ್ರಸಿದ್ಧ ಸ್ಥಳಗಳು', 'Famous places')}</h2>
            <div className="ec-cards">
                {Object.entries(PLACES).map(([key, [photo]]) => {
                    const title = splitTitle(data.places[key].title);
                    return (
                        <button key={key} type="button" className="ec-tile kp-place" onClick={() => go(`places-${key}`)}>
                            <Photo id={photo} />
                            <span><b>{t(title.kn, title.en)}</b></span>
                        </button>
                    );
                })}
            </div>
            <PhotoCredits ids={Object.values(PLACES).map(([photo]) => photo)} />
        </>
    );
};

const Place = ({ id }) => {
    const { t } = useLang();
    const place = data.places[id];
    const [photo, slug] = PLACES[id];
    const district = districtBySlug(slug);
    return (
        <>
            <Photo id={photo} credit className="kp-lead-photo" />
            <p className="kp-intro" lang="kn">{kn(place.description)}</p>
            <h2 className="ec-h2"><MapPin size={19} aria-hidden="true" /> {t('ನೋಡಬೇಕಾದ ಸ್ಥಳಗಳು', 'Places to see')}</h2>
            <Cards items={place.subPlaces} />
            <Link to={`/districts/${slug}`} className="btn btn-secondary ec-more">
                {t(`${district.name} ಜಿಲ್ಲೆಯ ಪೂರ್ಣ ಮಾಹಿತಿ`, `More about ${district.nameEn} district`)} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
        </>
    );
};

const Government = () => {
    const { t } = useLang();
    const { cabinet, government } = data;
    return (
        <>
            <p className="kp-intro" lang="kn">{kn(government.intro)}</p>
            <Facts rows={government.facts} />
            <h2 className="ec-h2">{t('ಸಚಿವ ಸಂಪುಟ', 'Cabinet')} <small className="kp-asof">({cabinet.asOf})</small></h2>
            <div className="ec-text-cards" lang="kn">
                {cabinet.members.map((m) => <article key={m.name} className="ec-card"><span className="ec-en">{m.role}</span><h3>{m.name}</h3><p>{m.dept}</p></article>)}
            </div>
            <p className="ec-note"><Info size={16} aria-hidden="true" /> <span lang="kn">{cabinet.note} <a href={cabinet.source} target="_blank" rel="noopener noreferrer">{t('ಮೂಲ', 'Source')}</a></span></p>
        </>
    );
};

const Symbols = () => {
    const { t } = useLang();
    return (
        <div className="ec-text-cards">
            {data.symbols.map((s) => {
                const [label, value] = s.name.split(': ');
                return <article key={label} className="ec-card kp-symbol"><DataIcon value={s.icon} size={30} /><span className="ec-en">{label}</span><h3>{t(value, SYMBOL_EN[label])}</h3></article>;
            })}
        </div>
    );
};

const CONTENT = {
    about: About,
    wonders: Wonders,
    personalities: People,
    stateSymbols: Symbols,
    government: Government,
    geography: () => (
        <>
            <p className="kp-intro" lang="kn">{kn(data.geography.intro)}</p>
            <Cards items={data.geography.regions} />
            <Facts rows={data.geography.facts} />
        </>
    ),
    artForms: () => <Cards items={data.artForms} />,
    cuisine: () => <Cards items={data.cuisine} />,
    festivals: () => <Cards items={data.festivals} facts={(x) => [['ಯಾವಾಗ', 'When', x.month], ['ಎಲ್ಲಿ', 'Where', x.region]]} />,
    rivers: () => <Cards items={data.rivers} facts={(x) => [['ಉದ್ದ', 'Length', x.length], ['ಉಗಮ', 'Source', x.origin], ['ಜಿಲ್ಲೆಗಳು', 'Districts', x.districts]]} />,
    wildlife: () => <Cards items={data.wildlife} facts={(x) => [['ಎಲ್ಲಿ', 'Where', x.location], ['ವಿಸ್ತೀರ್ಣ', 'Area', x.area], ['ಪ್ರಾಣಿಗಳು', 'Animals', x.animals]]} />,
    languages: () => <Cards items={data.languages} facts={(x) => [['ಮಾತನಾಡುವವರು', 'Speakers', x.speakers], ['ಲಿಪಿ', 'Script', x.script], ['ಜ್ಞಾನಪೀಠ', 'Jnanpith', x.jnanpith > 0 && x.jnanpith]]} />,
    education: () => <Cards items={data.education} facts={(x) => [['ಎಲ್ಲಿ', 'Where', x.location], ['ಸ್ಥಾಪನೆ', 'Founded', x.established], ['ವಿಭಾಗ', 'Field', x.type]]} />,
    transport: () => <Cards items={data.transport.items} facts={(x) => [['ಪ್ರಮುಖ', 'Main', x.value]]} />,
};

const placeName = (id) => splitTitle(data.places[id].title);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

const Karnataka = () => {
    const { t, lang } = useLang();
    const [params, setParams] = useSearchParams();
    const wanted = params.get('s') || 'about';
    const placeId = wanted.startsWith('places-') ? wanted.slice(7) : null;
    const section = CONTENT[wanted] || PLACES[placeId] ? wanted : 'about';
    const isPlace = section.startsWith('places-');
    const quote = useMemo(() => pick(data.quotes), []);
    const [fact, setFact] = useState(() => pick(data.facts));

    const go = (id) => {
        setParams(id === 'about' ? {} : { s: id });
        window.scrollTo({ top: 0 });
    };

    const topic = TOPICS.find(([id]) => id === section);
    const heading = isPlace ? t(placeName(placeId).kn, placeName(placeId).en) : t(topic[2], topic[3]);
    const Content = CONTENT[section];
    const navButton = (id, Icon, label) => (
        <button key={id} type="button" onClick={() => go(id)} aria-current={section === id ? 'page' : undefined}><Icon size={16} aria-hidden="true" /> {label}</button>
    );

    return (
        <div className="animate-in">
            <PageHeader icon={Landmark} title={t('ಕರ್ನಾಟಕ ವೈಭವ', 'Culture of Karnataka')} subtitle={t('ಜನ, ಸ್ಥಳ, ಕಲೆ, ಹಬ್ಬ, ಅಡುಗೆ ಮತ್ತು ಪ್ರಕೃತಿ', 'People, places, art, festivals, food and nature')} wide={1112} />
            <div className="kp-layout">
                {/* Phones: one menu instead of a long list */}
                <label className="kp-select">
                    <span>{t('ವಿಷಯ', 'Topic')}</span>
                    <select value={section} onChange={(e) => go(e.target.value)}>
                        <optgroup label={t('ವಿಷಯಗಳು', 'Topics')}>{TOPICS.map(([id, , a, b]) => <option key={id} value={id}>{t(a, b)}</option>)}</optgroup>
                        <optgroup label={t('ಸ್ಥಳಗಳು', 'Places')}>{Object.keys(PLACES).map((id) => <option key={id} value={`places-${id}`}>{t(placeName(id).kn, placeName(id).en)}</option>)}</optgroup>
                    </select>
                </label>

                <nav className="kp-nav" aria-label={t('ಪರಿವಿಡಿ', 'Contents')}>
                    <h2>{t('ವಿಷಯಗಳು', 'Topics')}</h2>
                    {TOPICS.map(([id, Icon, a, b]) => navButton(id, Icon, t(a, b)))}
                    {ELSEWHERE.map(([to, Icon, a, b]) => <Link key={to} to={to}><Icon size={16} aria-hidden="true" /> {t(a, b)} <ArrowUpRight size={13} aria-hidden="true" /></Link>)}
                    <h2>{t('ಸ್ಥಳಗಳು', 'Places')}</h2>
                    {Object.keys(PLACES).map((id) => navButton(`places-${id}`, MapPin, t(placeName(id).kn, placeName(id).en)))}
                </nav>

                <article className="kp-main" key={section}>
                    <h2 className="kp-title">{heading}</h2>
                    {lang === 'en' && <p className="ec-note"><Info size={16} aria-hidden="true" /> <span>Names and headings are in English; the descriptions are written in Kannada.</span></p>}
                    {isPlace ? <Place id={placeId} /> : <Content go={go} />}

                    <aside className="kp-extras">
                        <blockquote lang="kn">
                            <Quote size={18} aria-hidden="true" />
                            <p>{quote.text}</p>
                            <cite>{t(quote.author, quote.authorEn)}, {quote.work}</cite>
                        </blockquote>
                        <div>
                            <h3><Lightbulb size={17} aria-hidden="true" /> {t('ನಿಮಗೆ ಗೊತ್ತೇ?', 'Did you know?')}</h3>
                            <p aria-live="polite" lang="kn">{fact}</p>
                            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFact(pick(data.facts.filter((f) => f !== fact)))}><RefreshCw size={14} aria-hidden="true" /> {t('ಇನ್ನೊಂದು', 'Another')}</button>
                        </div>
                    </aside>
                </article>
            </div>
        </div>
    );
};

export default Karnataka;
