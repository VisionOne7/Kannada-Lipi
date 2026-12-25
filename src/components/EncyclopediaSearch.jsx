import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useLang } from '../lib/i18n';

/** Search across every district, person, place, festival and business. */
const EncyclopediaSearch = () => {
    const { t, lang } = useLang();
    const [query, setQuery] = useState('');
    const [engine, setEngine] = useState(null);
    const input = useRef(null);
    const load = () => { if (!engine) import('../lib/encyclopedia').then(setEngine).catch(() => {}); };
    const results = engine && query.trim() ? engine.search(query) : null;

    return (
        <div className="ec-search">
            <div className="ec-search-box">
                <Search size={20} aria-hidden="true" />
                <input
                    ref={input}
                    type="search"
                    value={query}
                    onFocus={load}
                    onChange={(e) => { load(); setQuery(e.target.value); }}
                    placeholder={t('ಜಿಲ್ಲೆ, ವ್ಯಕ್ತಿ, ಸ್ಥಳ, ಹಬ್ಬ, ಉದ್ಯಮ ಹುಡುಕಿ', 'Search districts, people, places, festivals, businesses')}
                    aria-label={t('ಕರ್ನಾಟಕ ವಿಶ್ವಕೋಶದಲ್ಲಿ ಹುಡುಕಿ', 'Search the Karnataka encyclopedia')}
                />
                {query && <button type="button" onClick={() => { setQuery(''); input.current?.focus(); }} aria-label={t('ಅಳಿಸಿ', 'Clear')}><X size={18} /></button>}
            </div>
            <div aria-live="polite">
                {results && (results.length ? (
                    <ul className="ec-results">
                        {results.map((r, i) => (
                            <li key={i}>
                                <Link to={r.to}>
                                    <span>{t(r.kn, r.en || r.kn)}{lang !== 'en' && r.en && <small>{r.en}</small>}</span>
                                    <em>{t(r.kind, r.kindEn)}</em>
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : <p className="ec-none">{t('ಏನೂ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ.', 'Nothing found. Try another word.')}</p>)}
            </div>
        </div>
    );
};

export default EncyclopediaSearch;
