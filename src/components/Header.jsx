import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { Sun, Moon, Search, ALargeSmall, X } from 'lucide-react';
import { UI_EVENTS, emit } from '../lib/ui';
import { usePref } from '../lib/prefs';
import { NAV_GROUPS } from '../data/siteNav';
import { NavDropdown, MenuTiles } from './NavLinks';
import GitHubStar from './GitHubStar';
import InstallApp from './InstallApp';
import { useLang } from '../lib/i18n';
import './Header.css';

const Header = () => {
    const [theme, setTheme] = useState(localStorage.getItem('kannadalipi_theme') || 'light');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeRef = useRef(null);
    const { lang, setLang, t } = useLang();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('kannadalipi_theme', theme);
    }, [theme]);

    useEffect(() => {
        if (!isMenuOpen) return undefined;
        // Hold the page still, move focus into the menu, and give it back on closing.
        const opener = document.activeElement;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus({ preventScroll: true });
        const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
            opener?.focus?.({ preventScroll: true });
        };
    }, [isMenuOpen]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    // The phone tab bar's "More" opens this menu; the search palette can flip the theme.
    useEffect(() => {
        const openMenu = () => setIsMenuOpen(true);
        const flipTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
        window.addEventListener(UI_EVENTS.openMenu, openMenu);
        window.addEventListener(UI_EVENTS.toggleTheme, flipTheme);
        return () => {
            window.removeEventListener(UI_EVENTS.openMenu, openMenu);
            window.removeEventListener(UI_EVENTS.toggleTheme, flipTheme);
        };
    }, []);

    const [textSize, setTextSize] = usePref('textSize');

    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="header-content">
                <NavLink to="/" className="logo" onClick={closeMenu}>
                    <img src="/images/logo.png" alt="ಕನ್ನಡ ಲಿಪಿ" className="logo-img" />
                    <span className="logo-text">ಕನ್ನಡ ಲಿಪಿ</span>
                </NavLink>

                <nav className="nav-desktop" aria-label={t('ಮುಖ್ಯ ಮೆನು', 'Main menu')}>
                    <NavLink to="/" className="nav-link">{t('ಮುಖಪುಟ', 'Home')}</NavLink>
                    {NAV_GROUPS.map((g) => <NavDropdown key={g.id} group={g} />)}
                    <NavLink to="/about" className="nav-link">{t('ನಮ್ಮ ಬಗ್ಗೆ', 'About')}</NavLink>
                </nav>

                <div className="header-actions">
                    <button
                        className="header-search"
                        onClick={() => emit(UI_EVENTS.openPalette)}
                        aria-label={t('ಹುಡುಕಿ (Ctrl + K)', 'Search (Ctrl + K)')}
                        title={t('ಹುಡುಕಿ (Ctrl + K)', 'Search (Ctrl + K)')}
                    >
                        <Search size={17} aria-hidden="true" />
                        <span className="header-search-label">{t('ಹುಡುಕಿ', 'Search')}</span>
                        <kbd>Ctrl K</kbd>
                    </button>
                    <GitHubStar className="gh-star-header" />
                    <InstallApp />
                    <button
                        className="theme-btn lang-btn"
                        onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
                        title={lang === 'en' ? 'ಕನ್ನಡ ಇಂಟರ್ಫೇಸ್' : 'English interface'}
                        aria-label={lang === 'en' ? 'ಇಂಟರ್ಫೇಸ್ ಅನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ' : 'Switch interface to English'}
                    >
                        {lang === 'en' ? 'ಕ' : 'EN'}
                    </button>

                    <button
                        className="theme-btn"
                        onClick={toggleTheme}
                        title={theme === 'dark' ? t('ಬೆಳಕಿನ ಥೀಮ್', 'Light theme') : t('ಕತ್ತಲೆ ಥೀಮ್', 'Dark theme')}
                        aria-label={theme === 'dark' ? t('ಬೆಳಕಿನ ಥೀಮ್', 'Light theme') : t('ಕತ್ತಲೆ ಥೀಮ್', 'Dark theme')}
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <button
                        className={`hamburger-btn ${isMenuOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                        aria-label={t('ಮೆನು', 'Menu')}
                        aria-expanded={isMenuOpen}
                    >
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                    </button>
                </div>
            </div>

            {/* Mobile nav — portaled to document.body to escape all stacking contexts */}
            {createPortal(
                <>
                    <div className={`nav-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
                    <nav className={`nav-mobile ${isMenuOpen ? 'nav-open' : ''}`} aria-label={t('ಎಲ್ಲಾ ಪುಟಗಳು', 'All pages')}>
                        <div className="mm-head">
                            <img src="/images/logo.png" alt="" />
                            <span>ಕನ್ನಡ ಲಿಪಿ</span>
                            <button ref={closeRef} className="mobile-close" onClick={closeMenu} aria-label={t('ಮೆನು ಮುಚ್ಚಿ', 'Close menu')}><X size={20} /></button>
                        </div>
                        <MenuTiles onPick={closeMenu} />
                        <div className="mobile-text-size" role="group" aria-label={t('ಅಕ್ಷರದ ಗಾತ್ರ', 'Text size')}>
                            <ALargeSmall size={18} aria-hidden="true" />
                            <span>{t('ಅಕ್ಷರದ ಗಾತ್ರ', 'Text size')}</span>
                            {['100', '112', '125'].map((size, i) => (
                                <button
                                    key={size}
                                    className={textSize === size ? 'on' : ''}
                                    onClick={() => setTextSize(size)}
                                    aria-pressed={textSize === size}
                                    style={{ fontSize: `${0.85 + i * 0.15}rem` }}
                                >
                                    ಅ
                                </button>
                            ))}
                        </div>
                        <GitHubStar />
                    </nav>
                </>,
                document.body
            )}
        </header>
    );
};

export default Header;
