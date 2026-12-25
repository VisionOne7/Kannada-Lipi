/**
 * The Karnataka section of the site, in one list.
 * Used by the /karnataka hub page, the header menu and the home page, so a new
 * Karnataka page only needs adding here.
 */
import { Landmark, MapPin, ScrollText, IndianRupee, HelpCircle, HandHeart } from 'lucide-react';

export const KARNATAKA_SECTIONS = [
    {
        id: 'culture',
        path: '/karnataka/culture',
        icon: Landmark,
        title: 'ಕರ್ನಾಟಕ ವೈಭವ',
        titleEn: 'Culture',
        desc: 'ಪ್ರಸಿದ್ಧ ವ್ಯಕ್ತಿಗಳು, ಸ್ಥಳಗಳು, ಅದ್ಭುತಗಳು, ಕಲೆ, ಹಬ್ಬಗಳು, ಅಡುಗೆ, ನದಿಗಳು ಮತ್ತು ವನ್ಯಜೀವಿ',
        descEn: 'People, places, wonders, art, festivals, food, rivers and wildlife',
    },
    {
        id: 'districts',
        path: '/districts',
        icon: MapPin,
        title: 'ಜಿಲ್ಲೆಗಳು',
        titleEn: 'Districts',
        desc: 'ನಕ್ಷೆ ಮತ್ತು ೩೧ ಜಿಲ್ಲೆಗಳ ಪೂರ್ಣ ಮಾಹಿತಿ: ಸ್ಥಳಗಳು, ಉದ್ಯಮ, ತಾಲ್ಲೂಕುಗಳು',
        descEn: 'A map and a full page for each district: places, industry, taluks',
    },
    {
        id: 'timeline',
        path: '/karnataka/timeline',
        icon: ScrollText,
        title: 'ಇತಿಹಾಸ',
        titleEn: 'History',
        desc: 'ಶಿಲಾಯುಗದಿಂದ ಇಂದಿನವರೆಗೆ: ರಾಜವಂಶಗಳು, ಮುಖ್ಯ ಘಟನೆಗಳು, ಚಿತ್ರಗಳು',
        descEn: 'From the Stone Age to today: dynasties, key events and photos',
    },
    {
        id: 'economy',
        path: '/economy',
        icon: IndianRupee,
        title: 'ಆರ್ಥಿಕತೆ',
        titleEn: 'Economy',
        desc: 'ಪ್ರತಿ ಜಿಲ್ಲೆಯ ಉದ್ಯಮಿಗಳು, ಕೈಗಾರಿಕೆಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಉತ್ಪನ್ನಗಳು',
        descEn: 'Entrepreneurs, industries and local products of every district',
    },
    {
        id: 'quiz',
        path: '/quiz',
        icon: HelpCircle,
        title: 'ರಸಪ್ರಶ್ನೆ',
        titleEn: 'Quiz',
        desc: 'ನಿಮಗೆ ಕರ್ನಾಟಕದ ಬಗ್ಗೆ ಎಷ್ಟು ಗೊತ್ತು? ಪರೀಕ್ಷಿಸಿಕೊಳ್ಳಿ',
        descEn: 'How well do you know Karnataka? Test yourself',
    },
    {
        id: 'services',
        path: '/services',
        icon: HandHeart,
        title: 'ಯೋಜನೆ ಮತ್ತು ಸೇವೆಗಳು',
        titleEn: 'Schemes and services',
        desc: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಅಧಿಕೃತ ಜಾಲತಾಣಗಳು',
        descEn: 'Government schemes, online services, scholarships and official websites',
    },
];

const PATHS = ['/karnataka', ...KARNATAKA_SECTIONS.map((s) => s.path)];

/** True on every Karnataka page, including those of single districts. */
export const isKarnatakaPath = (path) => PATHS.includes(path) || path.startsWith('/districts/');
