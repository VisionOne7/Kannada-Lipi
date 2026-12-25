import React from 'react';
import { CalendarDays } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { digits } from '../lib/digits';
import { eventFor } from '../data/onThisDay';
import { Photo, PhotoCredits } from './Photo';

const MONTHS_KN = ['ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const OnThisDay = () => {
    const { t, lang } = useLang();
    const e = eventFor();
    return (
        <section className="ec-day" aria-labelledby="on-this-day">
            {e.photo && <Photo id={e.photo} className="ec-day-photo" />}
            <div>
                <h2 id="on-this-day"><CalendarDays size={16} aria-hidden="true" /> {e.today ? t('ಕರ್ನಾಟಕದಲ್ಲಿ ಈ ದಿನ', 'This day in Karnataka') : t('ಮುಂದಿನ ವಿಶೇಷ ದಿನ', 'Coming up in Karnataka')}</h2>
                <p className="ec-day-text">{t(e.kn, e.en)}</p>
                <p className="ec-day-date">{t(`${digits(e.day, lang)} ${MONTHS_KN[e.month - 1]} ${digits(e.year, lang)}`, `${e.day} ${MONTHS_EN[e.month - 1]} ${e.year}`)}</p>
                {e.photo && <PhotoCredits ids={[e.photo]} />}
            </div>
        </section>
    );
};

export default OnThisDay;
