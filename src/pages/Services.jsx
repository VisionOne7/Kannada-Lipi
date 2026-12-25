import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle, ExternalLink, HandHeart, Info, LayoutGrid, Search, UserCheck, X } from 'lucide-react';
import { SERVICES, SERVICE_TOPICS } from '../data/services';
import { useLang } from '../lib/i18n';
import { digits } from '../lib/digits';
import PageHeader from '../components/PageHeader';
import DataIcon from '../components/DataIcon';
import './Encyclopedia.css';
import './Services.css';

const count = (id) => SERVICES.filter((s) => s.topics.includes(id)).length;
const host = (url) => new URL(url).host.replace(/^www\./, '');
const PREVIEW = 3; // cards per topic until one is chosen
const tidy = (s) => s.toLowerCase().replace(/[\u200c\u200d]/g, '');

const ServiceCard = ({ item }) => {
    const { t, lang } = useLang();
    return (
        <article className="ec-card sv-card">
            <h3><DataIcon value={item.icon} size={20} /> <span>{t(item.kn, item.en)}</span></h3>
            <span className="ec-en" lang={lang === 'en' ? 'kn' : 'en'}>{lang === 'en' ? item.kn : item.en}</span>
            <p lang="kn">{item.desc}</p>
            {item.benefit && <p className="sv-fact" lang="kn"><CheckCircle size={15} aria-hidden="true" /> <span><b>ಲಾಭ:</b> {item.benefit}</span></p>}
            {item.who && <p className="sv-fact" lang="kn"><UserCheck size={15} aria-hidden="true" /> <span><b>ಅರ್ಹತೆ:</b> {item.who}</span></p>}
            <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${t(item.kn, item.en)}: ${host(item.url)}`}><ExternalLink size={14} aria-hidden="true" /> {host(item.url)}</a>
        </article>
    );
};

const Services = () => {
    const { t, lang } = useLang();
    const [params, setParams] = useSearchParams();
    // Typing changes this first and the address after, so no letter is lost
    const [query, setQuery] = useState(params.get('q') || '');
    const topic = SERVICE_TOPICS.find((x) => x.id === params.get('topic'));
    const show = (next) => { setQuery(next.q || ''); setParams(next, { replace: true }); };

    // A search looks through every topic
    const found = useMemo(() => {
        const q = tidy(query.trim());
        return q ? SERVICES.filter((s) => tidy(`${s.kn} ${s.en} ${s.desc} ${host(s.url)}`).includes(q)) : null;
    }, [query]);

    const groups = SERVICE_TOPICS.filter((x) => !topic || x === topic)
        .map((x) => ({ ...x, items: SERVICES.filter((s) => (topic ? s.topics.includes(x.id) : s.topics[0] === x.id)) }));

    return (
        <div className="animate-in">
            <PageHeader icon={HandHeart} title={t('ಯೋಜನೆ ಮತ್ತು ಸೇವೆಗಳು', 'Schemes and services')} subtitle={t('ಅಧಿಕೃತ ಜಾಲತಾಣಗಳ ಕೊಂಡಿಗಳೊಂದಿಗೆ', 'With links to the official websites')} wide={1112} />
            <div className="ec-body">
                <div className="ec-search">
                    <div className="ec-search-box">
                        <Search size={18} aria-hidden="true" />
                        <input type="search" value={query} onChange={(e) => show(e.target.value ? { q: e.target.value } : {})}
                            placeholder={t('ಯೋಜನೆ, ಸೇವೆ ಅಥವಾ ಇಲಾಖೆ ಹುಡುಕಿ', 'Search schemes, services and departments')}
                            aria-label={t('ಯೋಜನೆ ಮತ್ತು ಸೇವೆ ಹುಡುಕಿ', 'Search schemes and services')} />
                        {query && <button type="button" onClick={() => show({})} aria-label={t('ಅಳಿಸಿ', 'Clear')}><X size={16} aria-hidden="true" /></button>}
                    </div>
                </div>
                <div className="ec-tabs sv-topics" role="group" aria-label={t('ವಿಷಯ', 'Topic')}>
                    <button type="button" aria-pressed={!topic && !found} onClick={() => show({})}><LayoutGrid size={15} aria-hidden="true" /> {t('ಎಲ್ಲಾ', 'All')}</button>
                    {SERVICE_TOPICS.map((x) => (
                        <button key={x.id} type="button" aria-pressed={!found && topic === x} onClick={() => show({ topic: x.id })}><DataIcon value={x.icon} size={15} /> {t(x.kn, x.en)}</button>
                    ))}
                </div>

                <div aria-live="polite">
                    {found && <p className="ec-sub">{found.length ? t(`${digits(found.length, 'kn')} ಫಲಿತಾಂಶ`, `${digits(found.length, lang)} found`) : t('ಏನೂ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ.', 'Nothing found. Try another word.')}</p>}
                </div>
                {found
                    ? <div className="ec-text-cards">{found.map((s) => <ServiceCard key={s.en} item={s} />)}</div>
                    : groups.map((g) => (
                        <section key={g.id}>
                            <h2 className="ec-h2"><DataIcon value={g.icon} size={19} /> {t(g.kn, g.en)}</h2>
                            <div className="ec-text-cards">{(topic ? g.items : g.items.slice(0, PREVIEW)).map((s) => <ServiceCard key={s.en} item={s} />)}</div>
                            {!topic && g.items.length > PREVIEW && (
                                <button type="button" className="btn btn-secondary btn-sm sv-more" onClick={() => { show({ topic: g.id }); window.scrollTo({ top: 0 }); }}>
                                    {t(`${g.kn}: ಎಲ್ಲಾ ${digits(count(g.id), 'kn')} ನೋಡಿ`, `${g.en}: see all ${count(g.id)}`)} <ArrowRight size={14} aria-hidden="true" />
                                </button>
                            )}
                        </section>
                    ))}

                <p className="ec-note"><Info size={16} aria-hidden="true" /> <span>{t('ಸಾಮಾನ್ಯ ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ. ಅರ್ಹತೆ ಮತ್ತು ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ ಜಾಲತಾಣದಲ್ಲಿ ನೋಡಿ. ಹಣ ಪಾವತಿಸುವ ಮುನ್ನ ಜಾಲತಾಣದ ವಿಳಾಸ ಪರಿಶೀಲಿಸಿ.', 'For general information only. Check eligibility and dates on the official website, and check the address before paying.')}</span></p>
            </div>
        </div>
    );
};

export default Services;
