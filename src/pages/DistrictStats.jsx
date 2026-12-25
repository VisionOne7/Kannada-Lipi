import React, { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, BarChart3, GraduationCap, Grid3x3, IndianRupee, LayoutGrid, MapPin, Users } from 'lucide-react';
import { DISTRICTS, STATE_TOTALS } from '../data/districtStats';
import { DISTRICT_GDP } from '../data/districtGDP';
import { DISTRICT_LIST, slugOf } from '../data/districts';
import { DISTRICT_PATHS, MAP_VIEWBOX } from '../data/karnatakaMap';
import { useLang } from '../lib/i18n';
import { digits, num } from '../lib/digits';
import PageHeader from '../components/PageHeader';
import { Photo, PhotoCredits } from '../components/Photo';
import BarList from '../components/BarList';
import './Encyclopedia.css';
import './DistrictStats.css';

// Census-era districts (Vijayanagara counted within Ballari) with output added
const ROWS = DISTRICTS.map((d) => ({ ...d, gddp: DISTRICT_GDP.find((g) => g.name === d.name).gddp }));
const byName = (nameEn) => DISTRICT_LIST.find((d) => d.nameEn === nameEn);

const METRICS = [
    { key: 'population', kn: 'ಜನಸಂಖ್ಯೆ', en: 'Population', Icon: Users, show: (v, lang) => num(v, lang) },
    { key: 'literacy', kn: 'ಸಾಕ್ಷರತೆ', en: 'Literacy', Icon: GraduationCap, max: 100, show: (v, lang) => `${digits(v, lang)}%` },
    { key: 'density', kn: 'ಜನಸಾಂದ್ರತೆ', en: 'People per sq km', Icon: Grid3x3, show: (v, lang) => num(v, lang) },
    { key: 'gddp', kn: 'ಆರ್ಥಿಕ ಉತ್ಪನ್ನ', en: 'Output', Icon: IndianRupee, show: (v, lang) => `₹${num(Math.round(v / 100), lang)} ${lang === 'en' ? 'crore' : 'ಕೋಟಿ'}` },
];

const MetricPicker = ({ value, onChange }) => {
    const { t } = useLang();
    return (
        <div className="ec-tabs" role="group" aria-label={t('ಏನನ್ನು ತೋರಿಸಬೇಕು', 'What to show')}>
            {METRICS.map(({ key, kn, en, Icon }) => (
                <button key={key} type="button" aria-pressed={value.key === key} onClick={() => onChange(METRICS.find((m) => m.key === key))}><Icon size={15} aria-hidden="true" /> {t(kn, en)}</button>
            ))}
        </div>
    );
};

const MapTab = ({ metric, setMetric }) => {
    const { t, lang } = useLang();
    const [active, setActive] = useState('Bengaluru Urban');
    const info = ROWS.find((d) => d.nameEn === active);
    const page = byName(active);

    // Five equal groups of six districts, lowest to highest
    const groups = useMemo(() => {
        const sorted = [...ROWS].sort((a, b) => a[metric.key] - b[metric.key]);
        const of = {};
        sorted.forEach((d, i) => { of[d.nameEn] = Math.floor(i / 6) + 1; });
        return { of, low: sorted[0][metric.key], high: sorted[sorted.length - 1][metric.key] };
    }, [metric]);

    return (
        <>
            <MetricPicker value={metric} onChange={setMetric} />
            <div className="dm-layout">
                <div className="dm-map">
                    <svg viewBox={MAP_VIEWBOX} role="group" aria-label={t('ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಗಳ ನಕ್ಷೆ', 'Map of Karnataka districts')}>
                        {/* The selected district is drawn last so its outline stays on top */}
                        {[...DISTRICT_PATHS].sort((a, b) => (a.name === active) - (b.name === active)).map((dp) => {
                            const d = ROWS.find((x) => x.nameEn === dp.name);
                            return (
                                <path
                                    key={dp.name}
                                    d={dp.d}
                                    role="button"
                                    tabIndex={0}
                                    aria-pressed={active === dp.name}
                                    aria-label={`${t(d.name, d.nameEn)}: ${metric.show(d[metric.key], lang)}`}
                                    className={`dm-g${groups.of[dp.name]}${active === dp.name ? ' dm-on' : ''}`}
                                    onMouseEnter={() => setActive(dp.name)}
                                    onClick={() => setActive(dp.name)}
                                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(dp.name); } }}
                                />
                            );
                        })}
                    </svg>
                    <div className="dm-legend">
                        <span>{metric.show(groups.low, lang)}</span>
                        <i aria-hidden="true">{[1, 2, 3, 4, 5].map((g) => <b key={g} className={`dm-key${g}`} />)}</i>
                        <span>{metric.show(groups.high, lang)}</span>
                    </div>
                    <p className="ec-source">{t('ಬಣ್ಣ ಗಾಢವಾದಷ್ಟೂ ಹೆಚ್ಚು. ಬಳ್ಳಾರಿಯಲ್ಲಿ ವಿಜಯನಗರವೂ ಸೇರಿದೆ (೨೦೧೧).', 'A stronger colour means a higher figure. Ballari includes Vijayanagara (2011).')}</p>
                </div>

                <aside className="dm-info" aria-live="polite">
                    <Photo id={page.photo} />
                    <div>
                        <h2>{t(info.name, info.nameEn)}</h2>
                        <p>{t(digits(page.special, 'kn'), page.descEn)}</p>
                        <dl>
                            {METRICS.map((m) => <React.Fragment key={m.key}><dt>{t(m.kn, m.en)}</dt><dd>{m.show(info[m.key], lang)}</dd></React.Fragment>)}
                        </dl>
                        <Link to={`/districts/${page.slug}`} className="btn btn-primary">{t('ಜಿಲ್ಲೆಯ ಪುಟ ತೆರೆಯಿರಿ', 'Open district page')} <ArrowRight size={16} aria-hidden="true" /></Link>
                        {active === 'Ballari' && <Link to="/districts/vijayanagara" className="dm-also">{t('ವಿಜಯನಗರ ಜಿಲ್ಲೆ', 'Vijayanagara district')}</Link>}
                    </div>
                </aside>
            </div>
            <dl className="ec-stats">
                {[[t('ಒಟ್ಟು ಜನಸಂಖ್ಯೆ', 'State population'), num(STATE_TOTALS.population, lang)], [t('ರಾಜ್ಯ ಸಾಕ್ಷರತೆ', 'State literacy'), `${digits(STATE_TOTALS.literacy, lang)}%`], [t('ವಿಸ್ತೀರ್ಣ', 'Area'), `${num(STATE_TOTALS.area, lang)} ${t('ಚ.ಕಿ.ಮೀ', 'sq km')}`], [t('ಜಿಲ್ಲೆಗಳು', 'Districts'), digits(STATE_TOTALS.districts, lang)]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
        </>
    );
};

const ListTab = () => {
    const { t, lang } = useLang();
    return (
        <>
            <div className="ec-cards">
                {DISTRICT_LIST.map((d) => (
                    <Link key={d.slug} to={`/districts/${d.slug}`} className="ec-tile">
                        <Photo id={d.photo} />
                        <span><b>{t(d.name, d.nameEn)}</b><small>{t(digits(d.special, lang), d.descEn)}</small></span>
                    </Link>
                ))}
            </div>
            <PhotoCredits ids={DISTRICT_LIST.map((d) => d.photo)} />
        </>
    );
};

const StatsTab = ({ metric, setMetric }) => {
    const { t, lang } = useLang();
    const sorted = [...ROWS].sort((a, b) => b[metric.key] - a[metric.key]);
    return (
        <>
            <MetricPicker value={metric} onChange={setMetric} />
            <section className="ec-panel">
                <h2 className="ec-h2">{t(`${metric.kn}: ಮೊದಲ ೧೦ ಜಿಲ್ಲೆಗಳು`, `${metric.en}: top 10 districts`)}</h2>
                <BarList label={t(metric.kn, metric.en)} items={sorted.slice(0, 10).map((d) => ({ name: t(d.name, d.nameEn), to: `/districts/${slugOf(d.nameEn)}`, value: d[metric.key], max: metric.max, text: metric.show(d[metric.key], lang) }))} />
            </section>
            <div className="table-wrap">
                <table className="ec-table dm-table">
                    <thead><tr><th scope="col">#</th><th scope="col">{t('ಜಿಲ್ಲೆ', 'District')}</th>{METRICS.map((m) => <th key={m.key} scope="col">{t(m.kn, m.en)}</th>)}</tr></thead>
                    <tbody>
                        {sorted.map((d, i) => (
                            <tr key={d.nameEn}>
                                <td>{digits(i + 1, lang)}</td>
                                <th scope="row"><Link to={`/districts/${slugOf(d.nameEn)}`}>{t(d.name, d.nameEn)}</Link></th>
                                {METRICS.map((m) => <td key={m.key}>{m.show(d[m.key], lang)}</td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

const TABS = [
    { key: 'map', kn: 'ನಕ್ಷೆ', en: 'Map', Icon: MapPin, View: MapTab },
    { key: 'list', kn: 'ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು', en: 'All districts', Icon: LayoutGrid, View: ListTab },
    { key: 'stats', kn: 'ಅಂಕಿಅಂಶ', en: 'Figures', Icon: BarChart3, View: StatsTab },
];

const DistrictStats = () => {
    const { t } = useLang();
    const navigate = useNavigate();
    const [params, setParams] = useSearchParams();
    const [metric, setMetric] = useState(METRICS[0]);
    if (params.get('tab') === 'economy') return <Navigate to="/economy" replace />; // moved
    const tab = TABS.find((x) => x.key === params.get('tab')) || TABS[0];
    return (
        <div className="animate-in">
            <PageHeader icon={MapPin} title={t('ಜಿಲ್ಲೆಗಳು', 'Districts')} subtitle={t('ನಕ್ಷೆಯಲ್ಲಿ ಒತ್ತಿ ಅಥವಾ ಪಟ್ಟಿಯಿಂದ ಆರಿಸಿ', 'Press the map, or choose from the list')} wide={1112} />
            <div className="ec-body">
                <div className="dm-bar">
                <div className="dtabs" role="group" aria-label={t('ನೋಟ', 'View')}>
                    {TABS.map(({ key, kn, en, Icon }) => (
                        <button key={key} type="button" className={`dtab ${tab.key === key ? 'active' : ''}`} aria-pressed={tab.key === key} onClick={() => setParams(key === 'map' ? {} : { tab: key }, { replace: true })}><Icon size={16} aria-hidden="true" /> {t(kn, en)}</button>
                    ))}
                </div>
                <select className="dm-jump" value="" aria-label={t('ಜಿಲ್ಲೆ ಆರಿಸಿ', 'Choose a district')} onChange={(e) => navigate(`/districts/${e.target.value}`)}>
                    <option value="" disabled>{t('ಜಿಲ್ಲೆ ಆರಿಸಿ', 'Choose a district')}</option>
                    {DISTRICT_LIST.map((d) => <option key={d.slug} value={d.slug}>{t(d.name, d.nameEn)}</option>)}
                </select>
                </div>
                <tab.View metric={metric} setMetric={setMetric} />
                <p className="ec-source dm-source">
                    {t('ಮೂಲ: ಭಾರತ ಜನಗಣತಿ ೨೦೧೧; ಆರ್ಥಿಕ ಅಂಕಿಗಳು data.gov.in, ೨೦೧೯-೨೦. ನಕ್ಷೆ:', 'Sources: Census of India 2011; economic figures from data.gov.in, 2019-20. Map:')}{' '}
                    <a href="https://github.com/udit-001/india-maps-data" target="_blank" rel="noopener noreferrer">india-maps-data</a>
                </p>
            </div>
        </div>
    );
};

export default DistrictStats;
