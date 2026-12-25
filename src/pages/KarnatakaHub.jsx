import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, ArrowRight } from 'lucide-react';
import KarnatakaCard from '../components/KarnatakaCard';
import EncyclopediaSearch from '../components/EncyclopediaSearch';
import OnThisDay from '../components/OnThisDay';
import { Photo, PhotoCredits } from '../components/Photo';
import { KARNATAKA_SECTIONS } from '../data/karnatakaSections';
import { TOPICS } from '../data/karnatakaTopics';
import { useLang } from '../lib/i18n';
import './Encyclopedia.css';
import './KarnatakaHub.css';

const FACTS = [
    ['ರಾಜಧಾನಿ', 'Capital', 'ಬೆಂಗಳೂರು', 'Bengaluru'],
    ['ರಚನೆ', 'Formed', '೧ ನವೆಂಬರ್ ೧೯೫೬', '1 November 1956'],
    ['ಜಿಲ್ಲೆಗಳು', 'Districts', '೩೧', '31'],
    ['ವಿಸ್ತೀರ್ಣ', 'Area', '೧,೯೧,೭೯೧ ಚ.ಕಿ.ಮೀ', '1,91,791 sq km'],
    ['ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿಗಳು', 'Jnanpith awards', '೮', '8'],
];

const SECTION_PHOTOS = { culture: 'w-belur', districts: 'd-kodagu', timeline: 't-banavasi', economy: 'd-chikkamagaluru', quiz: 'w-gol-gumbaz', services: 'd-bengaluru-urban' };

// Good first things to open
const START = [
    ['/karnataka/culture?s=places-hampi', 'ಹಂಪಿ', 'Hampi'],
    ['/districts/mysuru', 'ಮೈಸೂರು', 'Mysuru'],
    ['/karnataka/culture?s=wonders', 'ಅದ್ಭುತಗಳು', 'Wonders'],
    ['/karnataka/culture?s=personalities', 'ಪ್ರಸಿದ್ಧ ವ್ಯಕ್ತಿಗಳು', 'Notable people'],
];

const KarnatakaHub = () => {
    const { t } = useLang();
    return (
        <div className="kh-page animate-in">
            <header className="kh-hero">
                <div className="kh-hero-in">
                    <div>
                        <h1>{t('ಕರ್ನಾಟಕ ವಿಶ್ವಕೋಶ', 'Karnataka encyclopedia')}</h1>
                        <p>{t('೩೧ ಜಿಲ್ಲೆಗಳು, ಕದಂಬರಿಂದ ಇಂದಿನವರೆಗಿನ ಇತಿಹಾಸ, ಕಲೆ, ಜನ ಮತ್ತು ಉದ್ಯಮ. ನಮ್ಮ ನಾಡಿನ ಬಗ್ಗೆ ಕನ್ನಡದಲ್ಲೇ ತಿಳಿಯಿರಿ.', 'Its 31 districts, its history from the Kadambas to today, its arts, people and industry, all in one place.')}</p>
                        <EncyclopediaSearch />
                        <p className="kh-start">
                            {START.map(([to, kn, en]) => <Link key={to} to={to}>{t(kn, en)}</Link>)}
                        </p>
                    </div>
                    <Photo id="w-hampi" credit eager className="kh-photo" />
                </div>
            </header>

            <div className="kh-body">
                <dl className="kh-facts">
                    {FACTS.map(([kn, en, value, valueEn]) => <div key={en}><dt>{t(kn, en)}</dt><dd>{t(value, valueEn)}</dd></div>)}
                </dl>

                <section>
                    <h2 className="kh-h2">{t('ಅನ್ವೇಷಿಸಿ', 'Explore')}</h2>
                    <div className="kc-grid kc-photos">
                        {KARNATAKA_SECTIONS.map((s) => <KarnatakaCard key={s.id} section={s} photo={SECTION_PHOTOS[s.id]} />)}
                    </div>
                    <PhotoCredits ids={Object.values(SECTION_PHOTOS)} />
                </section>

                <section>
                    <h2 className="kh-h2">{t('ವಿಷಯ ಆರಿಸಿ', 'Pick a topic')}</h2>
                    <div className="kh-topics">
                        {TOPICS.map(([id, Icon, kn, en]) => (
                            <Link key={id} to={id === 'about' ? '/karnataka/culture' : `/karnataka/culture?s=${id}`}><Icon size={18} aria-hidden="true" /> {t(kn, en)}</Link>
                        ))}
                    </div>
                </section>

                <div className="kh-pair">
                    <OnThisDay />
                    <section className="kh-code">
                        <Code2 size={24} aria-hidden="true" />
                        <h2>{t('ಈ ಮಾಹಿತಿಯಿಂದ ಕೋಡ್ ಬರೆಯಿರಿ', 'Code with this data')}</h2>
                        <p>{t('ಜಿಲ್ಲೆಗಳ ಜನಸಂಖ್ಯೆ, ಸಾಕ್ಷರತೆ ಮತ್ತು ವಿಸ್ತೀರ್ಣವನ್ನು ನಿಮ್ಮ ಪ್ರೋಗ್ರಾಂನಲ್ಲೇ ಬಳಸಿ.', 'Use district population, literacy and area in your own programs.')}</p>
                        <Link to="/learn?lesson=25">{t('ಪಾಠ ತೆರೆಯಿರಿ', 'Open the lesson')} <ArrowRight size={16} aria-hidden="true" /></Link>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default KarnatakaHub;
