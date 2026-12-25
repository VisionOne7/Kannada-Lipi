import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowUp, ShieldCheck, WifiOff, Gift, Code2, Mail } from 'lucide-react';
import GitHubStar from './GitHubStar';
import { MenuLink } from './NavLinks';
import { ALL_GROUPS } from '../data/siteNav';
import { useLang } from '../lib/i18n';
import './Footer.css';

const Footer = () => {
    const { t } = useLang();

    const trust = [
        [Gift, t('ಉಚಿತ', 'Free')],
        [ShieldCheck, t('ಲಾಗಿನ್ ಇಲ್ಲ', 'No login')],
        [WifiOff, t('ಆಫ್‌ಲೈನ್', 'Offline')],
        [Code2, t('ಮುಕ್ತ ಮೂಲ', 'Open source')],
    ];

    return (
        <footer className="footer">
            <div className="ft-main">
                <div className="ft-brand">
                    <Link to="/" className="ft-logo">
                        <img src="/images/logo.png" alt="" />
                        <span>ಕನ್ನಡ ಲಿಪಿ</span>
                    </Link>
                    <p>{t('ಕನ್ನಡಿಗರಿಗಾಗಿ, ಕನ್ನಡಿಗರಿಂದಲೇ ನಿರ್ಮಿಸಲ್ಪಟ್ಟ ಆಧುನಿಕ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ.', 'A modern programming language in Kannada, built by Kannadigas for Kannadigas.')}</p>
                    <ul className="ft-trust">
                        {trust.map(([Icon, label]) => <li key={label}><Icon size={14} aria-hidden="true" /> {label}</li>)}
                    </ul>
                    <div className="ft-social">
                        <GitHubStar />
                        <a className="ft-icon-link" href="mailto:support@visionone7.in" aria-label={t('ಇಮೇಲ್', 'Email')}><Mail size={18} /></a>
                    </div>
                </div>

                <nav className="ft-links" aria-label={t('ಅಡಿಟಿಪ್ಪಣಿ ಲಿಂಕ್‌ಗಳು', 'Footer links')}>
                    {ALL_GROUPS.map((g) => (
                        <div key={g.id} className="ft-col">
                            <h2>{t(g.title, g.titleEn)}</h2>
                            {g.items.map((item) => (
                                <MenuLink key={item.path || item.href} item={item} className="ft-link">{t(item.title, item.titleEn)}</MenuLink>
                            ))}
                        </div>
                    ))}
                </nav>
            </div>

            <div className="ft-bottom">
                <p>&copy; {new Date().getFullYear()} {t('ಕನ್ನಡ ಲಿಪಿ', 'Kannada Lipi')} · <a href="https://www.visionone7.in" target="_blank" rel="noopener noreferrer">{t('VisionOne7 ಕೊಡುಗೆ', 'A VisionOne7 project')}</a></p>
                <p className="ft-love"><Heart size={14} aria-hidden="true" /> {t('ಕರ್ನಾಟಕಕ್ಕಾಗಿ ಪ್ರೀತಿಯಿಂದ', 'Made with love for Karnataka')} · {t('ಜೈ ಕರ್ನಾಟಕ', 'Jai Karnataka')}</p>
                <button className="ft-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t('ಮೇಲಕ್ಕೆ ಹೋಗಿ', 'Back to top')}>
                    <ArrowUp size={18} />
                </button>
            </div>

            <div className="ft-watermark" aria-hidden="true">ಕನ್ನಡ ಲಿಪಿ</div>
        </footer>
    );
};

export default Footer;
