import React, { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { KARNATAKA_SECTIONS } from '../data/karnatakaSections';
import { useLang } from '../lib/i18n';
import './KarnatakaCard.css';

// Section bar on every Karnataka page, so the other pages are one tap away.
const KarnatakaNav = () => {
    const { t } = useLang();
    const { pathname } = useLocation();
    const bar = useRef(null);
    // Keep the current page's chip in view on narrow screens
    useEffect(() => {
        const el = bar.current;
        const chip = el?.querySelector('.active');
        if (chip) el.scrollLeft = chip.offsetLeft - (el.clientWidth - chip.offsetWidth) / 2;
    }, [pathname]);
    return (
    <nav className="kn-bar" aria-label={t('ಕರ್ನಾಟಕ ವಿಭಾಗ', 'Karnataka section')}>
        <div className="kn-bar-inner" ref={bar}>
            <NavLink to="/karnataka" end className="kn-chip kn-chip-home">
                <Compass size={15} aria-hidden="true" /> {t('ಕರ್ನಾಟಕ', 'Karnataka')}
            </NavLink>
            <span className="kn-sep" aria-hidden="true" />
            {KARNATAKA_SECTIONS.map(({ id, path, icon: Icon, title, titleEn }) => (
                <NavLink key={id} to={path} className="kn-chip">
                    <Icon size={14} aria-hidden="true" /> {t(title, titleEn)}
                </NavLink>
            ))}
        </div>
    </nav>
    );
};

export default KarnatakaNav;
