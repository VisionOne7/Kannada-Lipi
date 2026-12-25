import React, { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { MapPin, Users, GraduationCap, Ruler, Grid3x3, IndianRupee, ArrowLeft, ArrowRight, ExternalLink, Waves, Sprout, Sparkles, Info, Briefcase, Table2 } from 'lucide-react';
import { DISTRICT_LIST, districtBySlug, rankOf, wikiUrl } from '../data/districts';
import { WONDERS } from '../data/wonders';
import { useLang } from '../lib/i18n';
import { digits, num } from '../lib/digits';
import PageHeader from '../components/PageHeader';
import { Photo, PhotoCredits } from '../components/Photo';
import BusinessCard from '../components/BusinessCard';
import NotFound from './NotFound';
import './Encyclopedia.css';

const Heading = ({ icon: Icon, children, id }) => <h2 className="ec-h2" id={id}><Icon size={19} aria-hidden="true" /> {children}</h2>;

const DistrictPage = ({ d }) => {
    const { t, lang } = useLang();
    const { hash } = useLocation();
    const n = (v) => num(v, lang);
    const say = (text) => digits(text, lang);

    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, [hash, d.slug]);

    const at = DISTRICT_LIST.indexOf(d);
    const prev = DISTRICT_LIST[(at + DISTRICT_LIST.length - 1) % DISTRICT_LIST.length];
    const next = DISTRICT_LIST[(at + 1) % DISTRICT_LIST.length];
    const wonders = WONDERS.filter((w) => w.location.startsWith(d.name));

    const stats = [
        ['population', Users, t('ಜನಸಂಖ್ಯೆ', 'Population'), (v) => n(v)],
        ['literacy', GraduationCap, t('ಸಾಕ್ಷರತೆ', 'Literacy'), (v) => `${say(v)}%`],
        ['area', Ruler, t('ವಿಸ್ತೀರ್ಣ', 'Area'), (v) => `${n(v)} ${t('ಚ.ಕಿ.ಮೀ', 'sq km')}`],
        ['density', Grid3x3, t('ಜನಸಾಂದ್ರತೆ (ಪ್ರತಿ ಚ.ಕಿ.ಮೀ)', 'People per sq km'), (v) => n(v)],
    ].filter(([key]) => d[key] != null);

    return (
        <div className="animate-in">
            <PageHeader icon={MapPin} title={t(d.name, d.nameEn)} subtitle={t(d.nameEn, d.descEn)} wide={1112} />
            <div className="ec-body">
                <div className="ec-hero">
                    <Photo id={d.photo} credit eager />
                    <div>
                        <p className="ec-lead" lang={lang === 'en' ? 'en' : 'kn'}>{t(say(d.special), d.descEn)}</p>
                        {lang !== 'en' && <p>{say(d.importance)}</p>}
                        <p className="ec-hq"><MapPin size={15} aria-hidden="true" /> {t('ಜಿಲ್ಲಾ ಕೇಂದ್ರ', 'Headquarters')}: <b lang="kn">{d.hq}</b></p>
                        <p className="ec-hq"><Waves size={15} aria-hidden="true" /> {t('ನದಿಗಳು', 'Rivers')}: <b lang="kn">{d.rivers.join(', ')}</b></p>
                        {d.note && <p className="ec-note"><Info size={16} aria-hidden="true" /> <span>{t(...d.note)}</span></p>}
                        <a className="btn btn-secondary btn-sm" href={wikiUrl(d.wikiKn, d.wikiEn)} target="_blank" rel="noopener noreferrer">
                            {d.wikiKn ? t('ಕನ್ನಡ ವಿಕಿಪೀಡಿಯದಲ್ಲಿ ಓದಿ', 'Read on Kannada Wikipedia') : t('ವಿಕಿಪೀಡಿಯದಲ್ಲಿ ಓದಿ (ಇಂಗ್ಲಿಷ್)', 'Read on Wikipedia')} <ExternalLink size={14} aria-hidden="true" />
                        </a>
                    </div>
                </div>

                {stats.length > 0 && (
                    <section aria-label={t('ಅಂಕಿಅಂಶ', 'Figures')}>
                        <dl className="ec-stats">
                            {stats.map(([key, Icon, label, show]) => (
                                <div key={key}>
                                    <dt><Icon size={15} aria-hidden="true" /> {label}</dt>
                                    <dd>{show(d[key])}</dd>
                                    <dd className="ec-rank">{t(`೩೦ರಲ್ಲಿ ${say(rankOf(d, key))}ನೇ ಸ್ಥಾನ`, `Rank ${rankOf(d, key)} of 30`)}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="ec-source">{t('ಮೂಲ: ಭಾರತ ಜನಗಣತಿ ೨೦೧೧', 'Source: Census of India 2011')}</p>
                    </section>
                )}

                {lang === 'en' && <p className="ec-note"><Info size={16} aria-hidden="true" /> <span>The lists below are written in Kannada.</span></p>}

                <div className="ec-columns" lang="kn">
                    <section className="ec-panel">
                        <Heading icon={Sparkles}>{t('ಪ್ರಸಿದ್ಧಿ', 'Known for')}</Heading>
                        <ul className="ec-list">{d.famous_for.map((x) => <li key={x}>{say(x)}</li>)}</ul>
                    </section>
                    <section className="ec-panel">
                        <Heading icon={Sprout}>{t('ಆರ್ಥಿಕತೆ', 'Economy')}</Heading>
                        <ul className="ec-list">{d.economy.map((x) => <li key={x}>{say(x)}</li>)}</ul>
                    </section>
                </div>

                <section>
                    <Heading icon={Briefcase} id="business">{t('ಉದ್ಯಮಿಗಳು ಮತ್ತು ಉದ್ಯಮ', 'Entrepreneurs and industry')}</Heading>
                    <div className="ec-biz-grid">{d.business.map((b) => <BusinessCard key={b.en} item={b} />)}</div>
                </section>

                {wonders.length > 0 && (
                    <section>
                        <Heading icon={Sparkles}>{t('ಇಲ್ಲಿನ ಅದ್ಭುತಗಳು', 'Wonders here')}</Heading>
                        <div className="ec-cards">
                            {wonders.map((w) => (
                                <Link key={w.id} to="/karnataka/culture?s=wonders" className="ec-tile">
                                    <Photo id={w.photo} />
                                    <span><b>{t(w.title, w.titleEn)}</b></span>
                                </Link>
                            ))}
                        </div>
                        <PhotoCredits ids={wonders.map((w) => w.photo)} />
                    </section>
                )}

                <section>
                    <Heading icon={Table2}>{t('ತಾಲ್ಲೂಕುಗಳು ಮತ್ತು ಆದಾಯ', 'Taluks and income')}</Heading>
                    <p className="ec-sub"><IndianRupee size={15} aria-hidden="true" /> {t(`ಜಿಲ್ಲೆಯ ಒಟ್ಟು ಉತ್ಪನ್ನ: ₹${n(Math.round(d.gddp / 100))} ಕೋಟಿ`, `District output: ₹${n(Math.round(d.gddp / 100))} crore`)}</p>
                    <div className="table-wrap">
                        <table className="ec-table">
                            <thead><tr><th scope="col">{t('ತಾಲ್ಲೂಕು', 'Taluk')}</th><th scope="col">{t('ಉತ್ಪನ್ನ (₹ ಕೋಟಿ)', 'Output (₹ crore)')}</th><th scope="col">{t('ತಲಾ ಆದಾಯ (₹)', 'Income per person (₹)')}</th></tr></thead>
                            <tbody>{d.taluks.map((x) => <tr key={x.name}><th scope="row">{t(x.kn, x.en)}</th><td>{n(Math.round(x.gddp / 100))}</td><td>{n(x.pci)}</td></tr>)}</tbody>
                        </table>
                    </div>
                    <p className="ec-source">{t('ಮೂಲ: data.gov.in, ೨೦೧೯-೨೦, ಪ್ರಸ್ತುತ ಬೆಲೆ', 'Source: data.gov.in, 2019-20, current prices')}</p>
                </section>

                <nav className="ec-pager" aria-label={t('ಇತರ ಜಿಲ್ಲೆಗಳು', 'Other districts')}>
                    <Link to={`/districts/${prev.slug}`}><ArrowLeft size={16} aria-hidden="true" /> {t(prev.name, prev.nameEn)}</Link>
                    <Link to="/districts?tab=list">{t('ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು', 'All districts')}</Link>
                    <Link to={`/districts/${next.slug}`}>{t(next.name, next.nameEn)} <ArrowRight size={16} aria-hidden="true" /></Link>
                </nav>
            </div>
        </div>
    );
};

const District = () => {
    const d = districtBySlug(useParams().slug);
    return d ? <DistrictPage key={d.slug} d={d} /> : <NotFound />;
};

export default District;
