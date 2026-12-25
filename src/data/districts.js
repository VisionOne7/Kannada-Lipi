/**
 * All 31 districts, joined from the census, economy, encyclopedia, business and
 * photo data. Vijayanagara was formed in 2021, so the 2011 census counts it
 * within Ballari; its taluks are separated here using the taluk economy data.
 */
import { DISTRICTS } from './districtStats';
import { DISTRICT_GDP } from './districtGDP';
import { DISTRICT_INFO } from './districtInfo';
import { DISTRICT_BUSINESS } from './districtBusiness';
import { TALUK_NAMES } from './talukNames.js';
import data from './karnataka.json';

// English name here → name used in karnataka.json, where they differ
const JSON_NAME = { Bagalkote: 'Bagalkot', Chamarajanagara: 'Chamarajanagar', Chikkaballapura: 'Chikkaballapur' };

// English description, Wikipedia titles (Kannada where an article exists)
const EXTRA = {
    'Bengaluru Urban': ["The state capital and India's IT capital", 'ಬೆಂಗಳೂರು ನಗರ ಜಿಲ್ಲೆ', 'Bengaluru Urban district'],
    Belagavi: ['Home of the Suvarna Vidhana Soudha and Kittur fort', 'ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ', 'Belagavi district'],
    Mysuru: ['The cultural capital: the palace, Dasara and sandalwood', 'ಮೈಸೂರು ಜಿಲ್ಲೆ', 'Mysore district'],
    Tumakuru: ['Coconut country and the Siddaganga Matha', null, 'Tumkur district'],
    Kalaburagi: ['Tur dal, the Bahmani fort and Sharana heritage', 'ಕಲಬುರಗಿ ಜಿಲ್ಲೆ', 'Kalaburagi district'],
    Ballari: ['Iron ore, steel and the Sandur hills', 'ಬಳ್ಳಾರಿ', 'Bellary district'],
    Vijayapura: ['Gol Gumbaz, Adil Shahi buildings and grapes', 'ವಿಜಯಪುರ ಜಿಲ್ಲೆ', 'Bijapur district, Karnataka'],
    'Dakshina Kannada': ['Coast, port, Tulu culture and the birthplace of many banks', 'ದಕ್ಷಿಣ ಕನ್ನಡ', 'Dakshina Kannada'],
    Dharwad: ['Hindustani music, literature and Dharwad peda', 'ಧಾರವಾಡ ಜಿಲ್ಲೆ', 'Dharwad district'],
    Shivamogga: ['Gateway to the Malnad, Jog Falls and Kuvempu’s home', 'ಶಿವಮೊಗ್ಗ ಜಿಲ್ಲೆ', 'Shimoga district'],
    'Bengaluru Rural': ['Devanahalli fort, the airport and vineyards', 'ಬೆಂಗಳೂರು ಉತ್ತರ (ದೊಡ್ಡಬಳ್ಳಾಪುರ)', 'Bengaluru Rural district'],
    Raichur: ['Rice land between the Krishna and the Tungabhadra', 'ರಾಯಚೂರು ಜಿಲ್ಲೆ', 'Raichur district'],
    Kolar: ['Gold fields, mangoes, tomatoes and milk', 'ಕೋಲಾರ', 'Kolar district'],
    Mandya: ['Sugar land on the Cauvery', 'ಮಂಡ್ಯ ಜಿಲ್ಲೆ', 'Mandya district'],
    Hassan: ['Hoysala temples at Belur and Halebidu', 'ಹಾಸನ ಜಿಲ್ಲೆ', 'Hassan district'],
    Bidar: ['Bidri metalwork and the Bahmani fort', 'ಬೀದರ್', 'Bidar district'],
    Davanagere: ['Benne dosa, cotton and trade in the middle of the state', null, 'Davanagere district'],
    Bagalkote: ['Badami, Pattadakal and Aihole', 'ಬಾಗಲಕೋಟೆ', 'Bagalkot district'],
    Gadag: ['Chalukya temples, weaving and Kumaravyasa', 'ಗದಗ', 'Gadag district'],
    Chitradurga: ['The stone fort, Onake Obavva and wind power', 'ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆ', 'Chitradurga district'],
    'Uttara Kannada': ['Beaches, Western Ghats forest and Gokarna', 'ಉತ್ತರ ಕನ್ನಡ', 'Uttara Kannada'],
    Chikkamagaluru: ['Coffee country and Mullayyanagiri, the highest peak', 'ಚಿಕ್ಕಮಗಳೂರು', 'Chikmagalur district'],
    Koppal: ['Anegundi, Anjanadri and ancient rock sites', null, 'Koppal district'],
    Haveri: ['Birthplace of Kanaka Dasa, and Byadagi chillies', 'ಹಾವೇರಿ', 'Haveri district'],
    Chamarajanagara: ['Bandipur tiger reserve and the BR Hills', 'ಚಾಮರಾಜನಗರ ಜಿಲ್ಲೆ', 'Chamarajanagar district'],
    Udupi: ['Krishna Matha, Udupi food and beaches', 'ಉಡುಪಿ ಜಿಲ್ಲೆ', 'Udupi district'],
    Chikkaballapura: ['Nandi Hills, grapes, silk and flowers', 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಜಿಲ್ಲೆ', 'Chikkaballapur district'],
    Ramanagara: ['Silk market, Channapatna toys and the Sholay hills', 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ (ರಾಮನಗರ) ಜಿಲ್ಲೆ', 'Ramanagara district'],
    Yadgir: ['The hill fort, tur, cotton and the Krishna river', 'ಯಾದಗಿರಿ ಜಿಲ್ಲೆ', 'Yadgir district'],
    Kodagu: ['Coffee hills and the source of the Cauvery', 'ಕೊಡಗು ಜಿಲ್ಲೆ', 'Kodagu district'],
    Vijayanagara: ['Hampi and the Tungabhadra dam', 'ವಿಜಯನಗರ ಜಿಲ್ಲೆ', 'Vijayanagara district'],
};

const NOTES = {
    Ramanagara: ['೨೦೨೫ರ ಮೇ ೨೩ರಂದು ಜಿಲ್ಲೆಗೆ ‘ಬೆಂಗಳೂರು ದಕ್ಷಿಣ’ ಎಂದು ಮರುನಾಮಕರಣ ಮಾಡಲಾಯಿತು.', 'The district was renamed Bengaluru South on 23 May 2025.'],
    'Bengaluru Rural': ['೨೦೨೫ರಲ್ಲಿ ಜಿಲ್ಲೆಗೆ ‘ಬೆಂಗಳೂರು ಉತ್ತರ’ ಎಂದು ಮರುನಾಮಕರಣ ಮಾಡಲಾಯಿತು.', 'The district was renamed Bengaluru North in 2025.'],
    Ballari: ['ಜನಸಂಖ್ಯೆ, ಸಾಕ್ಷರತೆ ಮತ್ತು ವಿಸ್ತೀರ್ಣದ ಅಂಕಿಗಳು ೨೦೧೧ರವು; ಆಗ ವಿಜಯನಗರ ಜಿಲ್ಲೆಯೂ ಬಳ್ಳಾರಿಯ ಭಾಗವಾಗಿತ್ತು.', 'Population, literacy and area are from 2011, when Vijayanagara was still part of Ballari.'],
    Vijayanagara: ['೨೦೨೧ರಲ್ಲಿ ಬಳ್ಳಾರಿಯಿಂದ ಬೇರ್ಪಟ್ಟ ಜಿಲ್ಲೆ; ೨೦೧೧ರ ಜನಗಣತಿಯಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಅಂಕಿಅಂಶಗಳಿಲ್ಲ.', 'Split from Ballari in 2021, so the 2011 census has no separate figures.'],
};

const VIJAYANAGARA_TALUKS = ['Hospet', 'Kudligi', 'Harapanahalli', 'Hagaribommanahalli', 'Hadagali', 'Kotturu'];

export const slugOf = (nameEn) => nameEn.toLowerCase().replace(/ /g, '-');

const build = (d) => {
    const { nameEn } = d;
    const entry = data.districts.find((x) => x.english === (JSON_NAME[nameEn] || nameEn));
    const inVijayanagara = (tk) => VIJAYANAGARA_TALUKS.includes(tk.name);
    let taluks = (DISTRICT_GDP.find((g) => g.name === (nameEn === 'Vijayanagara' ? 'ಬಳ್ಳಾರಿ' : d.name)) || { taluks: [] }).taluks;
    if (nameEn === 'Vijayanagara') taluks = taluks.filter(inVijayanagara);
    if (nameEn === 'Ballari') taluks = taluks.filter((tk) => !inVijayanagara(tk));
    taluks = taluks.map((tk) => { const [kn, en] = TALUK_NAMES[tk.name] || [tk.name, tk.name]; return { ...tk, kn, en }; });
    const [descEn, wikiKn, wikiEn] = EXTRA[nameEn];
    const slug = slugOf(nameEn);
    return {
        ...d,
        slug,
        photo: `d-${slug}`,
        hq: (DISTRICT_INFO[nameEn] || { hq: 'ಹೊಸಪೇಟೆ' }).hq,
        special: entry.special,
        ...entry.details,
        taluks,
        gddp: taluks.reduce((sum, tk) => sum + tk.gddp, 0),
        business: DISTRICT_BUSINESS[nameEn] || [],
        note: NOTES[nameEn],
        descEn,
        wikiKn,
        wikiEn,
    };
};

export const DISTRICT_LIST = [...DISTRICTS, { name: 'ವಿಜಯನಗರ', nameEn: 'Vijayanagara' }]
    .map(build)
    .sort((a, b) => a.nameEn.localeCompare(b.nameEn));

export const districtBySlug = (slug) => DISTRICT_LIST.find((d) => d.slug === slug);

/** Place of a district among those with census figures, 1 = highest. */
export const rankOf = (d, key) => (d[key] == null ? null : 1 + DISTRICT_LIST.filter((x) => x[key] > d[key]).length);

export const wikiUrl = (kn, en) => (kn
    ? `https://kn.wikipedia.org/wiki/${encodeURIComponent(kn.replace(/ /g, '_'))}`
    : `https://en.wikipedia.org/wiki/${encodeURIComponent(en.replace(/ /g, '_'))}`);
