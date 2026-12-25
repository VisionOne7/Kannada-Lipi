import React from 'react';
import { Link } from 'react-router-dom';
import { UserRound, Factory, Package, MapPin, ExternalLink } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { digits } from '../lib/digits';
import { wikiUrl } from '../data/districts';

const ICONS = { person: UserRound, company: Factory, craft: Package };

/** One entrepreneur, industry or local product. Pass `district` to link to its page. */
const BusinessCard = ({ item, district }) => {
    const { t, lang } = useLang();
    const Icon = ICONS[item.type];
    return (
        <article className="ec-biz">
            <span className={`ec-biz-icon ec-biz-${item.type}`}><Icon size={19} aria-hidden="true" /></span>
            <div>
                <h3>{t(item.kn, item.en)}</h3>
                <p>{t(digits(item.d, 'kn'), item.dEn)}</p>
                <div className="ec-biz-links">
                    {district && <Link to={`/districts/${district.slug}`}><MapPin size={13} aria-hidden="true" /> {t(district.name, district.nameEn)}</Link>}
                    {item.wiki && (
                        <a href={wikiUrl(null, item.wiki)} target="_blank" rel="noopener noreferrer" lang="en">
                            Wikipedia <ExternalLink size={12} aria-hidden="true" /><span className="sr-only">: {item.en}, {lang === 'en' ? 'opens in a new tab' : 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ'}</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
};

export default BusinessCard;
