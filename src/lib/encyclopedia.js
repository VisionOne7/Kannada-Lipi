/**
 * Search index over everything in the Karnataka section. Loaded only when the
 * reader starts searching, because it pulls in all the Karnataka data.
 */
import data from '../data/karnataka.json';
import { DISTRICT_LIST } from '../data/districts';
import { HISTORY } from '../data/history';
import { WONDERS } from '../data/wonders';
import { SERVICES } from '../data/services';
import { splitTitle } from './digits';

const topic = (s) => `/karnataka/culture?s=${s}`;
const make = (kind, kindEn, to, kn, en, extra = '') => ({ kind, kindEn, to, kn, en, extra });
const fromList = (list, kind, kindEn, to) => list.map((x) => {
    const title = splitTitle(x.name);
    return make(kind, kindEn, to, title.kn, x.nameEn || x.english || title.en, x.desc);
});

const INDEX = [
    ...DISTRICT_LIST.map((d) => make('ಜಿಲ್ಲೆ', 'District', `/districts/${d.slug}`, d.name, d.nameEn, `${d.special} ${d.famous_for.join(' ')} ${d.descEn} ${d.taluks.map((x) => `${x.kn} ${x.en}`).join(' ')}`)),
    ...fromList(data.personalities, 'ವ್ಯಕ್ತಿ', 'Person', topic('personalities')),
    ...Object.entries(data.places).flatMap(([key, place]) => {
        const title = splitTitle(place.title);
        return [
            make('ಸ್ಥಳ', 'Place', topic(`places-${key}`), title.kn, title.en, place.description),
            ...place.subPlaces.map((sp) => {
                const s = splitTitle(sp.name);
                return make('ಸ್ಥಳ', 'Place', topic(`places-${key}`), s.kn, s.en, sp.desc);
            }),
        ];
    }),
    ...WONDERS.map((w) => make('ಅದ್ಭುತ', 'Wonder', topic('wonders'), w.title, w.titleEn, w.desc)),
    ...DISTRICT_LIST.flatMap((d) => d.business.map((b) => make('ಉದ್ಯಮ', 'Business', `/districts/${d.slug}#business`, b.kn, b.en, `${b.d} ${b.dEn}`))),
    ...HISTORY.map((h) => make('ಇತಿಹಾಸ', 'History', `/karnataka/timeline#${h.id}`, ...h.name, [h.capital, h.ruler, h.text, ...h.events.flat()].flat().join(' '))),
    ...fromList(data.artForms, 'ಕಲೆ', 'Art', topic('artForms')),
    ...fromList(data.cuisine, 'ಅಡುಗೆ', 'Food', topic('cuisine')),
    ...fromList(data.festivals, 'ಹಬ್ಬ', 'Festival', topic('festivals')),
    ...fromList(data.rivers, 'ನದಿ', 'River', topic('rivers')),
    ...fromList(data.wildlife, 'ವನ್ಯಜೀವಿ', 'Wildlife', topic('wildlife')),
    ...fromList(data.education, 'ಶಿಕ್ಷಣ', 'Education', topic('education')),
    ...SERVICES.map((s) => make(s.topics[0] === 'schemes' ? 'ಯೋಜನೆ' : 'ಸೇವೆ', s.topics[0] === 'schemes' ? 'Scheme' : 'Service', `/services?q=${encodeURIComponent(s.kn)}`, s.kn, s.en, s.desc)),
    ...fromList(data.languages, 'ಭಾಷೆ', 'Language', topic('languages')),
];

const tidy = (s) => String(s || '').toLowerCase().replace(/[\u200c\u200d.]/g, '').trim();
const READY = INDEX.map((e) => ({ ...e, names: [tidy(e.kn), tidy(e.en)], all: tidy(`${e.kn} ${e.en} ${e.extra}`) }));

export const ENTRY_COUNT = INDEX.length;

/** Name matches first (those starting with the query on top), then text matches. */
export const search = (query, limit = 12) => {
    const q = tidy(query);
    if (!q) return [];
    const score = (e) => (e.names.some((n) => n.startsWith(q)) ? 0 : e.names.some((n) => n.includes(q)) ? 1 : e.all.includes(q) ? 2 : 9);
    return READY.map((e) => [score(e), e]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).slice(0, limit).map(([, e]) => e);
};
