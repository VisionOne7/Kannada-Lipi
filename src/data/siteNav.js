/**
 * The site's menu, in one list.
 * The desktop dropdowns, the phone menu, the phone tab bar and the footer all
 * read it, so a new page only needs adding here (Karnataka pages: karnatakaSections.js).
 */
import {
    BookOpen, FileCode2, Library, Trophy, Award, Smile, Shapes, Flame, Gamepad2,
    GraduationCap, ClipboardList, Compass, Info, GitFork, ShieldCheck, ScrollText,
} from 'lucide-react';
import { KARNATAKA_SECTIONS, isKarnatakaPath } from './karnatakaSections';

export const NAV_GROUPS = [
    {
        id: 'learn', path: '/learn', title: 'ಕಲಿಯಿರಿ', titleEn: 'Learn',
        items: [
            { path: '/learn', icon: BookOpen, title: 'ಪಾಠಗಳು', titleEn: 'Lessons', desc: 'ಮೊದಲ ಸಾಲಿನಿಂದ ಹಂತ ಹಂತವಾಗಿ', descEn: 'Step by step from the first line' },
            { path: '/learn?tab=examples', icon: FileCode2, title: 'ಉದಾಹರಣೆಗಳು', titleEn: 'Examples', desc: 'ಓಡಿಸಿ ನೋಡಬಹುದಾದ ಸಿದ್ಧ ಕೋಡ್', descEn: 'Ready programs you can run' },
            { path: '/learn?tab=reference', icon: Library, title: 'ಕಾರ್ಯಗಳ ಉಲ್ಲೇಖ', titleEn: 'Function reference', desc: 'ಪ್ರತಿ ಪದ ಮತ್ತು ಕಾರ್ಯದ ವಿವರಣೆ', descEn: 'Every keyword and function explained' },
            { path: '/progress', icon: Trophy, title: 'ನನ್ನ ಕಲಿಕೆ', titleEn: 'My learning', desc: 'ನಿಮ್ಮ ಪ್ರಗತಿ ಮತ್ತು ಬ್ಯಾಡ್ಜ್‌ಗಳು', descEn: 'Your progress and badges' },
            { path: '/certificate', icon: Award, title: 'ಪ್ರಮಾಣಪತ್ರ', titleEn: 'Certificate', desc: 'ಮುಗಿಸಿದವರಿಗೆ ಪ್ರಮಾಣಪತ್ರ', descEn: 'For those who finish' },
        ],
    },
    {
        id: 'kids', path: '/kids', title: 'ಮಕ್ಕಳು ಮತ್ತು ಶಾಲೆ', titleEn: 'Kids & schools',
        extraPaths: ['/assignment'],
        items: [
            { path: '/kids', icon: Smile, title: 'ಮಕ್ಕಳ ಕೋಡ್ ಲೋಕ', titleEn: 'Kids zone', desc: 'ಚಿತ್ರ ಬಿಡಿಸುತ್ತಾ ಕೋಡಿಂಗ್', descEn: 'Coding by drawing' },
            { path: '/play', icon: Shapes, title: 'ಆಡುತ್ತಾ ಕಲಿ', titleEn: 'Play and learn', desc: '೧ ರಿಂದ ೩ನೇ ತರಗತಿಗೆ, ಟೈಪಿಂಗ್ ಬೇಡ', descEn: 'Classes 1 to 3, no typing' },
            { path: '/challenge', icon: Flame, title: 'ಇಂದಿನ ಸವಾಲು', titleEn: 'Daily challenge', desc: 'ಪ್ರತಿದಿನ ಒಂದು ಹೊಸ ಸವಾಲು', descEn: 'A new problem every day' },
            { path: '/games', icon: Gamepad2, title: 'ಆಟಗಳು', titleEn: 'Games', desc: 'ಆಡುತ್ತಾ ಕೋಡ್ ಅಭ್ಯಾಸ', descEn: 'Practise code by playing' },
            { path: '/teachers', icon: GraduationCap, title: 'ಶಿಕ್ಷಕರಿಗೆ', titleEn: 'For teachers', desc: 'ತರಗತಿಯಲ್ಲಿ ಬಳಸುವ ವಿಧಾನ', descEn: 'How to use it in class' },
            { path: '/class', icon: ClipboardList, title: 'ತರಗತಿ ಫಲಿತಾಂಶ', titleEn: 'Class results', desc: 'ವಿದ್ಯಾರ್ಥಿಗಳ ಫಲಿತಾಂಶ ಒಂದೇ ಕಡೆ', descEn: "Students' results in one place" },
        ],
    },
    {
        id: 'karnataka', path: '/karnataka', title: 'ಕರ್ನಾಟಕ', titleEn: 'Karnataka',
        // The desktop dropdown links to the hub with its own row.
        items: KARNATAKA_SECTIONS,
        home: { path: '/karnataka', icon: Compass, title: 'ಕರ್ನಾಟಕ ಮುಖಪುಟ', titleEn: 'Karnataka home' },
    },
];

/** Pages about the site itself: phone menu and footer only. */
export const ABOUT_GROUP = {
    id: 'about', title: 'ಕನ್ನಡ ಲಿಪಿ', titleEn: 'K-Lipi',
    items: [
        { path: '/about', icon: Info, title: 'ನಮ್ಮ ಬಗ್ಗೆ', titleEn: 'About' },
        { href: 'https://github.com/VisionOne7/Kannada-Lipi/blob/main/CONTRIBUTING.md', icon: GitFork, title: 'ಕೊಡುಗೆ ನೀಡಿ', titleEn: 'Contribute' },
        { path: '/privacy', icon: ShieldCheck, title: 'ಗೌಪ್ಯತಾ ನೀತಿ', titleEn: 'Privacy policy' },
        { path: '/terms', icon: ScrollText, title: 'ಬಳಕೆಯ ನಿಯಮಗಳು', titleEn: 'Terms of use' },
    ],
};

/** Every group with all its links, the Karnataka hub included. */
export const ALL_GROUPS = [
    ...NAV_GROUPS.map((g) => (g.home ? { ...g, items: [g.home, ...g.items] } : g)),
    ABOUT_GROUP,
];

/** Which group a page belongs to: 'learn', 'kids', 'karnataka', 'about' or null. */
export const groupOf = (pathname) => {
    if (isKarnatakaPath(pathname)) return 'karnataka';
    const g = ALL_GROUPS.find((x) => x.extraPaths?.includes(pathname)
        || x.items.some((i) => i.path?.split('?')[0] === pathname));
    return g ? g.id : null;
};

/** Is this link the page being shown? Links with ?tab= are compared with the query too. */
export const isCurrent = (path, { pathname, search }) => {
    const [p, q = ''] = path.split('?');
    if (p !== pathname) return false;
    const tab = new URLSearchParams(search).get('tab') || 'lessons';
    return p !== '/learn' || tab === (new URLSearchParams(q).get('tab') || 'lessons');
};
