import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, MapPin, Mountain, Sparkles, Star, Trophy } from 'lucide-react';
import { WONDERS } from '../data/wonders';
import { DISTRICT_LIST } from '../data/districts';
import { useLang } from '../lib/i18n';
import { Photo, PhotoCredits } from './Photo';
import './Wonders.css';

const CATEGORIES = [
    { id: 'all', kn: 'ಎಲ್ಲಾ', en: 'All', Icon: Sparkles },
    { id: 'record', kn: 'ದಾಖಲೆಗಳು', en: 'Records', Icon: Trophy },
    { id: 'heritage', kn: 'ಪಾರಂಪರಿಕ', en: 'Heritage', Icon: Landmark },
    { id: 'nature', kn: 'ಪ್ರಕೃತಿ', en: 'Nature', Icon: Mountain },
];

/** The ten wonders, shown as a topic of the culture page. */
const Wonders = () => {
    const { t } = useLang();
    const [filter, setFilter] = useState('all');
    const shown = WONDERS.filter((w) => filter === 'all' || w.category === filter);
    return (
        <>
            <div className="ec-tabs wn-tabs" role="group" aria-label={t('ವರ್ಗ', 'Category')}>
                {CATEGORIES.map(({ id, kn, en, Icon }) => (
                    <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}><Icon size={15} aria-hidden="true" /> {t(kn, en)}</button>
                ))}
            </div>
            <div className="wn-grid">
                {shown.map((w) => {
                    const district = DISTRICT_LIST.find((d) => w.location.startsWith(d.name));
                    return (
                        <article key={w.id} className="wn-card">
                            <Photo id={w.photo} />
                            <div>
                                <h3>{t(w.title, w.titleEn)}</h3>
                                <p className="wn-wow" lang="kn"><Star size={14} aria-hidden="true" /> {w.wow}</p>
                                <p lang="kn">{w.desc}</p>
                                {district
                                    ? <Link to={`/districts/${district.slug}`}><MapPin size={14} aria-hidden="true" /> {t(district.name, district.nameEn)} <ArrowRight size={13} aria-hidden="true" /></Link>
                                    : <span className="wn-place"><MapPin size={14} aria-hidden="true" /> {w.location}</span>}
                            </div>
                        </article>
                    );
                })}
            </div>
            <PhotoCredits ids={shown.map((w) => w.photo)} />
        </>
    );
};

export default Wonders;
