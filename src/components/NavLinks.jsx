import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { ALL_GROUPS, groupOf, isCurrent } from '../data/siteNav';
import { useLang } from '../lib/i18n';

/** One link of the shared menu; opens a new tab when it leaves the site. */
export const MenuLink = ({ item, className, onClick, children }) => {
    const location = useLocation();
    if (item.href) {
        return <a className={className} href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClick}>{children}</a>;
    }
    const current = isCurrent(item.path, location);
    return (
        <Link to={item.path} className={`${className}${current ? ' active' : ''}`} aria-current={current ? 'page' : undefined} onClick={onClick}>
            {children}
        </Link>
    );
};

/**
 * Desktop dropdown. Opens on hover or keyboard focus (CSS). After a pick or
 * Escape it stays shut until the pointer or focus leaves.
 */
export const NavDropdown = ({ group }) => {
    const { t } = useLang();
    const { pathname } = useLocation();
    const [shut, setShut] = useState(false);
    const close = () => setShut(true);
    const reopen = () => setShut(false);
    const active = groupOf(pathname) === group.id;

    return (
        <div
            className={`nav-dropdown nav-dropdown-${group.id}${shut ? ' shut' : ''}`}
            onMouseLeave={reopen}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.matches(':hover')) reopen(); }}
            onKeyDown={(e) => { if (e.key === 'Escape') close(); }}
        >
            <Link to={group.path} className={`nav-link nav-dropdown-trigger${active ? ' active' : ''}`} onClick={close}>
                {t(group.title, group.titleEn)} <ChevronDown size={14} className="nav-dropdown-caret" aria-hidden="true" />
            </Link>
            <div className="nav-dropdown-menu nav-mega">
                <div className="nav-mega-grid">
                    {group.items.map((item) => (
                        <MenuLink key={item.path} item={item} className="nav-mega-item" onClick={close}>
                            <span className="nav-mega-icon"><item.icon size={18} aria-hidden="true" /></span>
                            <span className="nav-mega-text">
                                <span className="nav-mega-title">{t(item.title, item.titleEn)}</span>
                                <span className="nav-mega-desc">{t(item.desc, item.descEn)}</span>
                            </span>
                        </MenuLink>
                    ))}
                </div>
                {group.home && (
                    <Link to={group.path} className="nav-mega-all" onClick={close}>
                        {t('ಕರ್ನಾಟಕ ವಿಭಾಗದ ಎಲ್ಲವನ್ನೂ ನೋಡಿ', 'See everything in Karnataka')} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                )}
            </div>
        </div>
    );
};

/** Every page as small tiles, grouped: the phone and tablet menu. */
export const MenuTiles = ({ onPick }) => {
    const { t } = useLang();
    return ALL_GROUPS.map((g) => (
        <section key={g.id} className="mm-group">
            <h2>{t(g.title, g.titleEn)}</h2>
            <div className="mm-grid">
                {g.items.map((item) => (
                    <MenuLink key={item.path || item.href} item={item} className="mm-link" onClick={onPick}>
                        <item.icon size={18} aria-hidden="true" /> <span>{t(item.title, item.titleEn)}</span>
                    </MenuLink>
                ))}
            </div>
        </section>
    ));
};
