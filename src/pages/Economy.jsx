import React, { useMemo, useState } from 'react';
import { Briefcase, Building2, IndianRupee, MapPin, TrendingUp } from 'lucide-react';
import data from '../data/karnataka.json';
import { DISTRICT_LIST } from '../data/districts';
import { BUSINESS_TYPES } from '../data/districtBusiness';
import { useLang } from '../lib/i18n';
import { digits, num } from '../lib/digits';
import PageHeader from '../components/PageHeader';
import DataIcon from '../components/DataIcon';
import BarList from '../components/BarList';
import BusinessCard from '../components/BusinessCard';
import './Encyclopedia.css';
import './Economy.css';

// Approximate share of India's total. Farming is left out: its figure is a
// share of the state's people, not of the country's output.
const SHARES = [
    { kn: 'ಕಾಫಿ', en: 'Coffee', value: 70 },
    { kn: 'ರೇಷ್ಮೆ', en: 'Silk', value: 70 },
    { kn: 'ಐಟಿ ರಫ್ತು', en: 'IT exports', value: 38 },
    { kn: 'ಕಬ್ಬಿಣದ ಅದಿರು', en: 'Iron ore', value: 20 },
];

const SECTOR_EN = ['Information technology', 'Farming', 'Minerals and mining', 'Silk', 'Sandalwood', 'Coffee', 'Tourism'];

const BUSINESSES = DISTRICT_LIST.flatMap((district) => district.business.map((item) => ({ district, item })));
const PAGE = 6;

const Directory = () => {
    const { t, lang } = useLang();
    const [type, setType] = useState('person');
    const [slug, setSlug] = useState('');
    const [all, setAll] = useState(false);
    const found = useMemo(() => BUSINESSES.filter(({ district, item }) => (slug ? district.slug === slug : type === 'all' || item.type === type)), [type, slug]);
    const shown = all ? found : found.slice(0, PAGE);
    const reset = (fn) => (v) => { fn(v); setAll(false); };

    return (
        <section id="business">
            <h2 className="ec-h2"><Briefcase size={19} aria-hidden="true" /> {t('ಉದ್ಯಮಿಗಳು ಮತ್ತು ಉದ್ಯಮಗಳು, ಜಿಲ್ಲೆವಾರು', 'Entrepreneurs and industry by district')}</h2>
            <div className="econ-filters">
                <div className="ec-tabs" role="group" aria-label={t('ವಿಧ', 'Type')}>
                    {[...BUSINESS_TYPES, { id: 'all', kn: 'ಎಲ್ಲಾ', en: 'All' }].map((b) => (
                        <button key={b.id} type="button" aria-pressed={!slug && type === b.id} onClick={() => { setSlug(''); reset(setType)(b.id); }}>{t(b.kn, b.en)}</button>
                    ))}
                </div>
                <label>
                    <span className="sr-only">{t('ಜಿಲ್ಲೆ', 'District')}</span>
                    <select value={slug} onChange={(e) => reset(setSlug)(e.target.value)}>
                        <option value="">{t('ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು', 'All districts')}</option>
                        {DISTRICT_LIST.map((d) => <option key={d.slug} value={d.slug}>{t(d.name, d.nameEn)}</option>)}
                    </select>
                </label>
            </div>
            <div className="ec-biz-grid">{shown.map(({ district, item }) => <BusinessCard key={district.slug + item.en} item={item} district={district} />)}</div>
            {found.length > shown.length && (
                <button type="button" className="btn btn-secondary econ-more" onClick={() => setAll(true)}>{t(`ಇನ್ನೂ ${digits(found.length - PAGE, lang)} ತೋರಿಸಿ`, `Show ${found.length - PAGE} more`)}</button>
            )}
        </section>
    );
};

const Economy = () => {
    const { t, lang } = useLang();
    const [allDistricts, setAllDistricts] = useState(false);
    const ranked = [...DISTRICT_LIST].sort((a, b) => b.gddp - a.gddp);
    const top = allDistricts ? ranked : ranked.slice(0, 5);
    return (
        <div className="animate-in">
            <PageHeader icon={IndianRupee} title={t('ಕರ್ನಾಟಕದ ಆರ್ಥಿಕತೆ', 'Economy of Karnataka')} subtitle={t('ಉದ್ಯಮಿಗಳು, ಕೈಗಾರಿಕೆಗಳು ಮತ್ತು ಜಿಲ್ಲೆಗಳ ಉತ್ಪನ್ನ', 'Entrepreneurs, industry and what each district produces')} wide={1112} />
            <div className="ec-body">
                <div className="ec-columns">
                    <section className="ec-panel">
                        <h2 className="ec-h2"><TrendingUp size={19} aria-hidden="true" /> {t('ಭಾರತದಲ್ಲಿ ಕರ್ನಾಟಕದ ಪಾಲು', "Karnataka's share of India")}</h2>
                        <BarList label={t('ಪಾಲು', 'Share')} items={SHARES.map((s) => ({ name: t(s.kn, s.en), value: s.value, max: 100, text: `≈ ${digits(s.value, lang)}%` }))} />
                        <p className="ec-source">{t('ಅಂದಾಜು ಅಂಕಿಗಳು', 'Approximate figures')}</p>
                    </section>
                    <section className="ec-panel">
                        <h2 className="ec-h2"><IndianRupee size={19} aria-hidden="true" /> {t('ಹೆಚ್ಚು ಉತ್ಪನ್ನದ ಜಿಲ್ಲೆಗಳು (₹ ಕೋಟಿ)', 'Highest-output districts (₹ crore)')}</h2>
                        <BarList label={t('ಉತ್ಪನ್ನ', 'Output')} items={top.map((d) => ({ name: t(d.name, d.nameEn), to: `/districts/${d.slug}`, value: d.gddp, text: num(Math.round(d.gddp / 100), lang) }))} />
                        <p className="ec-source">data.gov.in, {t('೨೦೧೯-೨೦', '2019-20')}. {t('ತಾಲ್ಲೂಕುಗಳ ವಿವರ ಪ್ರತಿ ಜಿಲ್ಲೆಯ ಪುಟದಲ್ಲಿದೆ.', "Taluk figures are on each district's page.")}</p>
                        <button type="button" className="btn btn-secondary btn-sm econ-all" aria-expanded={allDistricts} onClick={() => setAllDistricts(!allDistricts)}>{allDistricts ? t('ಕಡಿಮೆ ತೋರಿಸಿ', 'Show fewer') : t('ಎಲ್ಲಾ ೩೧ ಜಿಲ್ಲೆಗಳು', 'All 31 districts')}</button>
                    </section>
                </div>

                <Directory />

                <section>
                    <h2 className="ec-h2"><Building2 size={19} aria-hidden="true" /> {t('ಪ್ರಮುಖ ವಲಯಗಳು', 'Main sectors')}</h2>
                    <div className="ec-text-cards econ-sectors">
                        {data.economy.map((s, i) => (
                            <article key={s.name} className="ec-card">
                                <h3><DataIcon value={s.icon} size={20} /> {t(s.name, SECTOR_EN[i])}</h3>
                                <p lang="kn"><b className="econ-share">{digits(s.contribution, 'kn')}</b></p>
                                <p lang="kn">{s.desc}</p>
                                <p className="econ-hub" lang="kn"><MapPin size={14} aria-hidden="true" /> {s.hub}</p>
                                <div className="ec-chips">{s.companies.map((x) => <span key={x}>{x}</span>)}</div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Economy;
