/**
 * Entrepreneurs, industries and local products of each district.
 *
 * Entries with a `wiki` name were checked against that English Wikipedia article.
 * Those without one are general descriptions of a well-known local trade or industry. A person
 * is listed under the district they were born in or built their business in, and
 * the text says which. Leave a district short rather than add a doubtful name.
 *
 * type: person | company | craft
 */
const p = (kn, en, d, dEn, wiki) => ({ type: 'person', kn, en, d, dEn, wiki });
const c = (kn, en, d, dEn, wiki) => ({ type: 'company', kn, en, d, dEn, wiki });
const k = (kn, en, d, dEn, wiki) => ({ type: 'craft', kn, en, d, dEn, wiki });

export const BUSINESS_TYPES = [
    { id: 'person', kn: 'ಉದ್ಯಮಿಗಳು', en: 'Entrepreneurs' },
    { id: 'company', kn: 'ಕೈಗಾರಿಕೆಗಳು', en: 'Industries' },
    { id: 'craft', kn: 'ಸ್ಥಳೀಯ ಉತ್ಪನ್ನಗಳು', en: 'Local products' },
];

export const DISTRICT_BUSINESS = {
    'Bengaluru Urban': [
        p('ಕಿರಣ್ ಮಜುಂದಾರ್-ಶಾ', 'Kiran Mazumdar-Shaw', 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಜನಿಸಿದ ಇವರು ೧೯೭೮ರಲ್ಲಿ ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಕಂಪನಿ ಬಯೋಕಾನ್ ಸ್ಥಾಪಿಸಿದರು.', 'Born in Bengaluru. Founded the biotechnology company Biocon in 1978.', 'Kiran Mazumdar-Shaw'),
        p('ನಂದನ್ ನಿಲೇಕಣಿ', 'Nandan Nilekani', 'ಇನ್ಫೋಸಿಸ್ ಸಹ-ಸಂಸ್ಥಾಪಕ; ಆಧಾರ್ ಯೋಜನೆಯ ರೂವಾರಿ. ಕುಟುಂಬದ ಮೂಲ ಶಿರಸಿ.', 'Co-founder of Infosys who led the Aadhaar project. The family comes from Sirsi.', 'Nandan Nilekani'),
        c('ಇನ್ಫೋಸಿಸ್', 'Infosys', 'ಏಳು ಎಂಜಿನಿಯರ್‌ಗಳು ೧೯೮೧ರಲ್ಲಿ ಸ್ಥಾಪಿಸಿದ ಐಟಿ ಕಂಪನಿ; ಕೇಂದ್ರ ಕಚೇರಿ ಬೆಂಗಳೂರು.', 'IT company founded by seven engineers in 1981, with its head office in Bengaluru.', 'Infosys'),
        c('ವಿಪ್ರೋ', 'Wipro', 'ಅಜೀಂ ಪ್ರೇಮ್‌ಜಿ ಬೆಳೆಸಿದ ಐಟಿ ಕಂಪನಿ; ಕೇಂದ್ರ ಕಚೇರಿ ಬೆಂಗಳೂರು.', 'IT company built up by Azim Premji, with its head office in Bengaluru.', 'Wipro'),
        c('ಎಚ್‌ಎಎಲ್', 'Hindustan Aeronautics Limited', 'ಯುದ್ಧವಿಮಾನ ಮತ್ತು ಹೆಲಿಕಾಪ್ಟರ್ ತಯಾರಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸಂಸ್ಥೆ.', 'Government-owned maker of combat aircraft and helicopters.', 'Hindustan Aeronautics Limited'),
        k('ಮೈಸೂರು ಸ್ಯಾಂಡಲ್ ಸೋಪ್', 'Mysore Sandal Soap', 'ನಾಲ್ವಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್ ೧೯೧೬ರಲ್ಲಿ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಆರಂಭಿಸಿದ ಕಾರ್ಖಾನೆಯ ಸಾಬೂನು.', 'Made since 1916, when Krishnaraja Wadiyar IV set up a soap factory in Bengaluru.', 'Mysore Sandal Soap'),
    ],
    'Bengaluru Rural': [
        c('ಕೆಂಪೇಗೌಡ ಅಂತಾರಾಷ್ಟ್ರೀಯ ವಿಮಾನ ನಿಲ್ದಾಣ', 'Kempegowda International Airport', 'ದೇವನಹಳ್ಳಿ ಸಮೀಪ ೨೦೦೮ರಲ್ಲಿ ಆರಂಭವಾದ ವಿಮಾನ ನಿಲ್ದಾಣ; ಸುತ್ತಲೂ ಕೈಗಾರಿಕೆ ಬೆಳೆದಿದೆ.', 'Opened near Devanahalli in 2008; industry has grown up around it.', 'Kempegowda International Airport'),
        c('ದೊಡ್ಡಬಳ್ಳಾಪುರ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ', 'Doddaballapura industrial area', 'ಅನೇಕ ರಾಷ್ಟ್ರೀಯ ಕಂಪನಿಗಳ ಕಾರ್ಖಾನೆಗಳಿರುವ ಕೈಗಾರಿಕಾ ನಗರ.', 'An industrial town with factories of several national companies.', 'Doddaballapura'),
    ],
    Ramanagara: [
        c('ಟೊಯೋಟಾ ಕಿರ್ಲೋಸ್ಕರ್ ಮೋಟಾರ್', 'Toyota Kirloskar Motor', '೧೯೯೭ರಲ್ಲಿ ಆರಂಭವಾದ ಕಾರು ತಯಾರಿಕಾ ಕಂಪನಿ; ಕೇಂದ್ರ ಕಚೇರಿ ಬಿಡದಿ.', 'Car maker formed in 1997, with its headquarters in Bidadi.', 'Toyota Kirloskar Motor'),
        k('ಚನ್ನಪಟ್ಟಣದ ಗೊಂಬೆಗಳು', 'Channapatna toys', 'ಅರಗಿನ ಬಣ್ಣ ಹಚ್ಚಿದ ಮರದ ಗೊಂಬೆಗಳು; ಭೌಗೋಳಿಕ ಸೂಚಕ (GI) ಮಾನ್ಯತೆ ಪಡೆದಿವೆ.', 'Lacquered wooden toys, protected by a geographical indication (GI).', 'Channapatna toys'),
    ],
    Tumakuru: [
        c('ಎಚ್‌ಎಎಲ್ ಹೆಲಿಕಾಪ್ಟರ್ ಕಾರ್ಖಾನೆ', 'HAL helicopter factory', 'ಗುಬ್ಬಿ ತಾಲ್ಲೂಕಿನಲ್ಲಿ ೨೦೨೩ರಲ್ಲಿ ಉದ್ಘಾಟನೆಯಾದ ಹೆಲಿಕಾಪ್ಟರ್ ತಯಾರಿಕಾ ಘಟಕ.', 'Helicopter plant in Gubbi taluk, opened in 2023.'),
        c('ಇಂಡಿಯಾ ಫುಡ್ ಪಾರ್ಕ್', 'India Food Park', '೨೦೧೪ರಲ್ಲಿ ಉದ್ಘಾಟನೆಯಾದ ಬೃಹತ್ ಆಹಾರ ಸಂಸ್ಕರಣಾ ಕೇಂದ್ರ.', 'Mega food-processing park, opened in 2014.', 'Tumkur'),
        c('ಪಾವಗಡ ಸೌರ ಉದ್ಯಾನ', 'Pavagada Solar Park', '೨,೦೫೦ ಮೆಗಾವ್ಯಾಟ್ ಸಾಮರ್ಥ್ಯದ, ವಿಶ್ವದ ದೊಡ್ಡ ಸೌರ ಉದ್ಯಾನಗಳಲ್ಲಿ ಒಂದು.', 'At 2,050 MW, one of the largest solar parks in the world.', 'Pavagada Solar Park'),
    ],
    Kolar: [
        c('ಕೋಲಾರ ಚಿನ್ನದ ಗಣಿ ಮತ್ತು ಬಿಇಎಂಎಲ್', 'Kolar Gold Fields and BEML', 'ಶತಮಾನಕ್ಕೂ ಹೆಚ್ಚು ಕಾಲ ಚಿನ್ನ ತೆಗೆದ ಗಣಿ ಪಟ್ಟಣ; ಇಲ್ಲಿ ಬಿಇಎಂಎಲ್ ಯಂತ್ರ ಕಾರ್ಖಾನೆಯಿದೆ.', 'Gold was mined here for over a century. The town also has a BEML heavy-machinery plant.', 'Kolar Gold Fields'),
        c('ನರಸಾಪುರ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ', 'Narasapura industrial area', 'ದ್ವಿಚಕ್ರ ವಾಹನ ಮತ್ತು ಮೊಬೈಲ್ ಫೋನ್ ತಯಾರಿಕಾ ಘಟಕಗಳಿರುವ ಪ್ರದೇಶ.', 'Home to two-wheeler and mobile phone factories.'),
    ],
    Chikkaballapura: [
        p('ಎನ್.ಆರ್. ನಾರಾಯಣ ಮೂರ್ತಿ', 'N. R. Narayana Murthy', 'ಶಿಡ್ಲಘಟ್ಟದಲ್ಲಿ ಜನಿಸಿದ ಇನ್ಫೋಸಿಸ್ ಸಹ-ಸಂಸ್ಥಾಪಕ.', 'Co-founder of Infosys, born in Sidlaghatta.', 'N. R. Narayana Murthy'),
        k('ಶಿಡ್ಲಘಟ್ಟದ ರೇಷ್ಮೆ', 'Sidlaghatta silk', 'ಕಚ್ಚಾ ರೇಷ್ಮೆಗೆ ಹೆಸರಾದ ಪಟ್ಟಣ.', 'A town known for its raw silk.', 'Sidlaghatta'),
    ],
    Chitradurga: [
        k('ಮೊಳಕಾಲ್ಮೂರು ಸೀರೆ', 'Molakalmuru sari', "'ಕರ್ನಾಟಕದ ಕಾಂಚೀಪುರಂ' ಎಂದು ಹೆಸರಾದ ರೇಷ್ಮೆ ಸೀರೆ; ೨೦೧೧ರಲ್ಲಿ GI ಮಾನ್ಯತೆ.", "Silk sari known as 'Karnataka Kanchipuram'; GI tag in 2011.", 'Molakalmuru sari'),
        c('ಚಳ್ಳಕೆರೆಯ ಎಣ್ಣೆ ಗಿರಣಿಗಳು', 'Challakere oil mills', 'ಶೇಂಗಾ ಎಣ್ಣೆ ಉದ್ಯಮಕ್ಕೆ ಹೆಸರಾದ ಪಟ್ಟಣ.', 'A town known for its groundnut oil trade.'),
    ],
    Davanagere: [
        c('ದಾವಣಗೆರೆ ಜವಳಿ ಉದ್ಯಮ', 'Davanagere textiles', "ಹತ್ತಿ ಗಿರಣಿಗಳಿಂದ 'ಕರ್ನಾಟಕದ ಮ್ಯಾಂಚೆಸ್ಟರ್' ಎಂಬ ಹೆಸರು ಪಡೆದ ನಗರ.", "Its cotton trade earned the city the name 'Manchester of Karnataka'.", 'Davanagere'),
        k('ದಾವಣಗೆರೆ ಬೆಣ್ಣೆ ದೋಸೆ', 'Davanagere benne dosa', 'ರಾಜ್ಯದಾದ್ಯಂತ ಹೋಟೆಲ್ ಉದ್ಯಮವಾಗಿ ಬೆಳೆದ ಸ್ಥಳೀಯ ರುಚಿ.', 'A local butter dosa now sold at eateries across the state.'),
    ],
    Shivamogga: [
        p('ನಿತಿನ್ ಕಾಮತ್', 'Nithin Kamath', 'ಶಿವಮೊಗ್ಗದಲ್ಲಿ ಜನನ; ಷೇರು ವಹಿವಾಟು ಸಂಸ್ಥೆ ಜೆರೋಧಾವನ್ನು ೨೦೧೦ರಲ್ಲಿ ಸ್ಥಾಪಿಸಿದರು.', 'Born in Shivamogga. Founded the stockbroking firm Zerodha in 2010.', 'Nithin Kamath'),
        c('ವಿಶ್ವೇಶ್ವರಯ್ಯ ಕಬ್ಬಿಣ ಮತ್ತು ಉಕ್ಕು ಕಾರ್ಖಾನೆ', 'Visvesvaraya Iron and Steel Plant', 'ಭದ್ರಾವತಿಯಲ್ಲಿ ೧೯೨೩ರಲ್ಲಿ ಮೈಸೂರು ಕಬ್ಬಿಣ ಕಾರ್ಖಾನೆಯಾಗಿ ಆರಂಭ.', 'Began in Bhadravathi in 1923 as the Mysore Iron Works.', 'Visvesvaraya Iron and Steel Plant'),
        c('ಮೈಸೂರು ಕಾಗದ ಕಾರ್ಖಾನೆ', 'Mysore Paper Mills', 'ಭದ್ರಾವತಿಯಲ್ಲಿ ೧೯೩೬ರಲ್ಲಿ ಸ್ಥಾಪನೆ.', 'Set up in Bhadravathi in 1936.', 'Mysore Paper Mills'),
    ],
    Mysuru: [
        p('ಎನ್. ರಂಗರಾವ್', 'N. Ranga Rao', '೧೯೪೮ರಲ್ಲಿ ಮೈಸೂರಿನಲ್ಲಿ ಆರಂಭಿಸಿದ ಉದ್ಯಮ ಇಂದು ಸೈಕಲ್ ಪ್ಯೂರ್ ಅಗರಬತ್ತಿಯಾಗಿ ಪ್ರಸಿದ್ಧ.', 'The business he began in Mysuru in 1948 now makes Cycle Pure agarbathi.', 'NR Group'),
        k('ಮೈಸೂರು ರೇಷ್ಮೆ', 'Mysore silk', 'ನಾಲ್ವಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್ ೧೯೧೨ರಲ್ಲಿ ರೇಷ್ಮೆ ಕಾರ್ಖಾನೆ ಸ್ಥಾಪಿಸಿದರು.', 'Krishnaraja Wadiyar IV founded the silk factory in 1912.', 'Mysore silk'),
        c('ಮೈಸೂರು ಪೇಂಟ್ಸ್ ಮತ್ತು ವಾರ್ನಿಶ್', 'Mysore Paints and Varnish', 'ಚುನಾವಣೆಯಲ್ಲಿ ಬಳಸುವ ಅಳಿಸಲಾಗದ ಶಾಯಿ ತಯಾರಿಸುವ ದೇಶದ ಏಕೈಕ ಅಧಿಕೃತ ಕಂಪನಿ.', 'The only company in India authorised to make the indelible ink used in elections.', 'Mysore Paints and Varnish'),
    ],
    Mandya: [
        c('ಮೈಸೂರು ಸಕ್ಕರೆ ಕಂಪನಿ', 'Mysore Sugar Company', "'ಮೈಶುಗರ್' ಎಂದೇ ಹೆಸರಾದ, ೧೯೩೩ರಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ.", "Known as 'MySugar', set up in 1933."),
        k('ಮಂಡ್ಯದ ಬೆಲ್ಲ', 'Mandya jaggery', 'ಕಾವೇರಿ ನೀರಾವರಿಯ ಕಬ್ಬಿನಿಂದ ಆಲೆಮನೆಗಳಲ್ಲಿ ತಯಾರಾಗುವ ಬೆಲ್ಲ.', 'Made in traditional alemane units from cane watered by the Cauvery.'),
    ],
    Chamarajanagara: [
        k('ಕೊಳ್ಳೇಗಾಲದ ರೇಷ್ಮೆ ನೇಯ್ಗೆ', 'Kollegal silk weaving', 'ಕೈಮಗ್ಗದ ರೇಷ್ಮೆ ಸೀರೆ ಮತ್ತು ವಸ್ತ್ರಕ್ಕೆ ಹೆಸರಾದ ಪಟ್ಟಣ.', 'A town known for handloom silk saris and cloth.'),
        c('ಕಪ್ಪು ಗ್ರಾನೈಟ್', 'Black granite', 'ಜಿಲ್ಲೆಯು ಕಪ್ಪು ಗ್ರಾನೈಟ್ ನಿಕ್ಷೇಪಗಳಿಗೆ ಹೆಸರಾಗಿದೆ.', 'The district is known for its black granite deposits.'),
    ],
    Kodagu: [
        c('ಟಾಟಾ ಕಾಫಿ ತೋಟಗಳು', 'Tata Coffee estates', 'ಕೊಡಗು, ಚಿಕ್ಕಮಗಳೂರು, ಹಾಸನದಲ್ಲಿ ತೋಟಗಳಿದ್ದ ಕಂಪನಿ; ೨೦೨೪ರಲ್ಲಿ ಟಾಟಾ ಕನ್ಸ್ಯೂಮರ್‌ನಲ್ಲಿ ವಿಲೀನ.', 'Ran estates in Kodagu, Chikkamagaluru and Hassan; merged into Tata Consumer in 2024.', 'Tata Coffee'),
        k('ಕೊಡಗಿನ ಕಿತ್ತಳೆ', 'Coorg orange', '೨೦೦೬ರಲ್ಲಿ GI ಮಾನ್ಯತೆ ಪಡೆದ ಕಿತ್ತಳೆ ತಳಿ.', 'An orange variety given GI status in 2006.', 'Coorg orange'),
    ],
    Hassan: [
        p('ಕ್ಯಾಪ್ಟನ್ ಜಿ.ಆರ್. ಗೋಪಿನಾಥ್', 'Captain G. R. Gopinath', 'ಗೊರೂರಿನಲ್ಲಿ ಜನಿಸಿದ ಇವರು ಕಡಿಮೆ ದರದ ವಿಮಾನಯಾನ ಸಂಸ್ಥೆ ಏರ್ ಡೆಕ್ಕನ್ ಸ್ಥಾಪಿಸಿದರು.', 'Born in Gorur. Founded the low-cost airline Air Deccan.', 'G. R. Gopinath'),
        k('ಸಕಲೇಶಪುರದ ಕಾಫಿ', 'Sakleshpur coffee', 'ಪಶ್ಚಿಮ ಘಟ್ಟದ ಅಂಚಿನ ಕಾಫಿ ಮತ್ತು ಮೆಣಸಿನ ತೋಟಗಳು.', 'Coffee and pepper estates on the edge of the Western Ghats.'),
    ],
    Chikkamagaluru: [
        p('ವಿ.ಜಿ. ಸಿದ್ಧಾರ್ಥ', 'V. G. Siddhartha', 'ಚಿಕ್ಕಮಗಳೂರಿನ ಕಾಫಿ ಬೆಳೆಗಾರ ಕುಟುಂಬದ ಇವರು ಕೆಫೆ ಕಾಫಿ ಡೇ ಸ್ಥಾಪಿಸಿದರು.', 'From a Chikkamagaluru coffee-growing family. Founded Café Coffee Day.', 'V. G. Siddhartha'),
        k('ಬಾಬಾಬುಡನ್‌ಗಿರಿ ಕಾಫಿ', 'Bababudangiri coffee', 'ಭಾರತದಲ್ಲಿ ಕಾಫಿ ಬೆಳೆ ಆರಂಭವಾಯಿತೆಂದು ನಂಬಲಾದ ಬೆಟ್ಟಗಳು.', "The hills where India's coffee growing is said to have begun.", 'Baba Budangiri'),
    ],
    'Dakshina Kannada': [
        p('ಅಮ್ಮೆಂಬಳ ಸುಬ್ಬರಾವ್ ಪೈ', 'Ammembal Subba Rao Pai', '೧೯೦೬ರಲ್ಲಿ ಮಂಗಳೂರಿನಲ್ಲಿ ಕೆನರಾ ಬ್ಯಾಂಕ್ ಸ್ಥಾಪಿಸಿದರು.', 'Founded Canara Bank in Mangaluru in 1906.', 'Canara Bank'),
        p('ಅತ್ತಾವರ ಬಾಲಕೃಷ್ಣ ಶೆಟ್ಟಿ', 'Attavar Balakrishna Shetty', '೧೯೩೧ರಲ್ಲಿ ಮಂಗಳೂರಿನಲ್ಲಿ ವಿಜಯಾ ಬ್ಯಾಂಕ್ ಸ್ಥಾಪಿಸಿದರು.', 'Founded Vijaya Bank in Mangaluru in 1931.', 'A. B. Shetty'),
        p('ಡಾ. ದೇವಿ ಶೆಟ್ಟಿ', 'Dr Devi Shetty', 'ಕಿನ್ನಿಗೋಳಿಯ ಹೃದಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕ; ನಾರಾಯಣ ಹೆಲ್ತ್ ಆಸ್ಪತ್ರೆಗಳ ಸ್ಥಾಪಕ.', 'Heart surgeon from Kinnigoli who founded the Narayana Health hospitals.', 'Devi Shetty'),
        p('ರಘುನಂದನ್ ಕಾಮತ್', 'Raghunandan Kamath', 'ಮೂಲ್ಕಿಯ ಹಣ್ಣಿನ ವ್ಯಾಪಾರಿಯ ಮಗ; ೧೯೮೪ರಲ್ಲಿ ಮುಂಬೈನಲ್ಲಿ ನ್ಯಾಚುರಲ್ ಐಸ್ ಕ್ರೀಮ್ ಆರಂಭಿಸಿದರು.', 'A fruit seller’s son from Mulki who started Natural Ice Cream in Mumbai in 1984.', 'Natural Ice Cream'),
        c('ಕ್ಯಾಂಪ್ಕೊ', 'CAMPCO', 'ಅಡಿಕೆ ಮತ್ತು ಕೋಕೋ ಬೆಳೆಗಾರರ ಸಹಕಾರ ಸಂಸ್ಥೆ; ೧೯೭೩ರಲ್ಲಿ ವಾರಣಾಶಿ ಸುಬ್ರಾಯ ಭಟ್ ಸ್ಥಾಪಿಸಿದರು.', 'Areca nut and cocoa growers’ co-operative, founded by Varanashi Subraya Bhat in 1973.', 'Campco'),
        c('ಎಂಆರ್‌ಪಿಎಲ್', 'MRPL', 'ಮಂಗಳೂರಿನ ಕಾಟಿಪಳ್ಳದಲ್ಲಿರುವ ತೈಲ ಸಂಸ್ಕರಣಾಗಾರ; ಸ್ಥಾಪನೆ ೧೯೮೮.', 'Oil refinery at Katipalla, Mangaluru, set up in 1988.', 'Mangalore Refinery and Petrochemicals Limited'),
    ],
    Udupi: [
        p('ಡಾ. ಟಿ.ಎಂ.ಎ. ಪೈ', 'Dr T. M. A. Pai', 'ಕಲ್ಯಾಣಪುರದಲ್ಲಿ ಜನನ; ಮಣಿಪಾಲವನ್ನು ಶಿಕ್ಷಣ ನಗರಿಯಾಗಿ ಕಟ್ಟಿ, ಸಿಂಡಿಕೇಟ್ ಬ್ಯಾಂಕ್ ಸಹ-ಸ್ಥಾಪಿಸಿದರು.', 'Born in Kallianpur. Built Manipal as a university town and co-founded Syndicate Bank.', 'T. M. A. Pai'),
        p('ಪಾರಂಪಳ್ಳಿ ಯಜ್ಞನಾರಾಯಣ ಮಯ್ಯ', 'Parampalli Yagnanarayana Maiya', 'ಸೋದರರೊಂದಿಗೆ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಆರಂಭಿಸಿದ ಹೋಟೆಲ್ ಮುಂದೆ ಎಂಟಿಆರ್ ಆಯಿತು.', 'The Bengaluru eatery he began with his brothers became MTR.', 'Mavalli Tiffin Rooms'),
        k('ಉಡುಪಿ ಅಡುಗೆ', 'Udupi cuisine', 'ಜಗತ್ತಿನಾದ್ಯಂತ ಉಡುಪಿ ಹೋಟೆಲ್‌ಗಳಾಗಿ ಬೆಳೆದ ಅಡುಗೆ ಪರಂಪರೆ.', 'A cooking tradition that grew into Udupi restaurants around the world.', 'Udupi cuisine'),
    ],
    'Uttara Kannada': [
        p('ಆರ್.ಎನ್. ಶೆಟ್ಟಿ', 'R. N. Shetty', 'ಮುರುಡೇಶ್ವರದ ಉದ್ಯಮಿ ಮತ್ತು ದಾನಿ; ಮೂಲಸೌಕರ್ಯ, ಸೆರಾಮಿಕ್ಸ್, ಹೋಟೆಲ್ ಮತ್ತು ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳನ್ನು ಕಟ್ಟಿದರು.', 'Entrepreneur and donor from Murudeshwar who built up infrastructure, ceramics, hotel and education ventures.', 'R. N. Shetty'),
        c('ಕೈಗಾ ಅಣು ವಿದ್ಯುತ್ ಕೇಂದ್ರ', 'Kaiga nuclear power station', '೨೦೦೦ರಿಂದ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿರುವ ನಾಲ್ಕು ಘಟಕಗಳ ಕೇಂದ್ರ.', 'Four units, in operation since 2000.', 'Kaiga Atomic Power Station'),
        c('ದಾಂಡೇಲಿ ಕಾಗದ ಉದ್ಯಮ', 'Dandeli paper mill', 'ವೆಸ್ಟ್ ಕೋಸ್ಟ್ ಪೇಪರ್ ಮಿಲ್ಸ್‌ನ ಕಾರ್ಖಾನೆಯಿರುವ ಪಟ್ಟಣ.', 'The town is home to the West Coast Paper Mills factory.'),
    ],
    Dharwad: [
        p('ಗುರುರಾಜ ದೇಶಪಾಂಡೆ', 'Gururaj Deshpande', 'ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ಜನನ; ಅಮೆರಿಕದಲ್ಲಿ ಸೈಕಮೋರ್ ನೆಟ್‌ವರ್ಕ್ಸ್ ಸಹ-ಸ್ಥಾಪಿಸಿದರು, ದೇಶಪಾಂಡೆ ಪ್ರತಿಷ್ಠಾನ ಕಟ್ಟಿದರು.', 'Born in Hubballi. Co-founded Sycamore Networks in the US and set up the Deshpande Foundation.', 'Gururaj Deshpande'),
        c('ವಿಆರ್‌ಎಲ್ ಲಾಜಿಸ್ಟಿಕ್ಸ್', 'VRL Logistics', 'ಹುಬ್ಬಳ್ಳಿ ಕೇಂದ್ರಿತ, ದೇಶದ ದೊಡ್ಡ ಸರಕು ಸಾಗಣೆ ಕಂಪನಿಗಳಲ್ಲಿ ಒಂದು.', 'Based in Hubballi, one of the largest transport companies in India.', 'VRL Group'),
        c('ಖಾದಿ ಗ್ರಾಮೋದ್ಯೋಗ ಸಂಯುಕ್ತ ಸಂಘ', 'Karnataka Khadi Gramodyoga Samyukta Sangha', 'ಹುಬ್ಬಳ್ಳಿಯ ಬೆಂಗೇರಿ ಮತ್ತು ಗರಗದಲ್ಲಿ ಅಧಿಕೃತ ರಾಷ್ಟ್ರಧ್ವಜ ತಯಾರಿಸುವ ಸಂಸ್ಥೆ.', 'Makes certified Indian national flags at Bengeri in Hubballi and at Garag.', 'Karnataka Khadi Gramodyoga Samyukta Sangha'),
        k('ಧಾರವಾಡ ಪೇಡಾ', 'Dharwad peda', 'ಸುಮಾರು ೧೭೫ ವರ್ಷಗಳ ಇತಿಹಾಸದ ಸಿಹಿ; GI ಮಾನ್ಯತೆ ಪಡೆದಿದೆ.', 'A sweet with about 175 years of history and a GI tag.', 'Dharwad pedha'),
        k('ನವಲಗುಂದ ಜಮಖಾನೆ', 'Navalgund durrie', 'ಜ್ಯಾಮಿತೀಯ ಮತ್ತು ಪಕ್ಷಿ ವಿನ್ಯಾಸದ ಕೈನೇಯ್ಗೆಯ ಹಾಸು; GI ಮಾನ್ಯತೆ.', 'Handwoven rugs with geometric and bird designs; GI tagged.', 'Navalgund durrie'),
    ],
    Gadag: [
        p('ವಿಜಯ ಸಂಕೇಶ್ವರ', 'Vijay Sankeshwar', 'ಬೆಟಗೇರಿಯಲ್ಲಿ ಜನನ; ವಿಆರ್‌ಎಲ್ ಸಮೂಹದ ಸ್ಥಾಪಕ. ೨೦೨೦ರಲ್ಲಿ ಪದ್ಮಶ್ರೀ.', 'Born in Betageri. Founder of the VRL Group; Padma Shri in 2020.', 'Vijay Sankeshwar'),
        c('ಕಣಗಿನಹಾಳ ಸಹಕಾರ ಸಂಘ', 'Kanaginahal co-operative', 'ಭಾರತದ ಮೊದಲ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ ಎಂದು ಹೆಸರಾಗಿದೆ (೧೯೦೫).', "Known as India's first agricultural credit co-operative (1905)."),
    ],
    Haveri: [
        p('ಸುಧಾ ಮೂರ್ತಿ', 'Sudha Murty', 'ಶಿಗ್ಗಾಂವಿಯಲ್ಲಿ ಜನನ; ಇನ್ಫೋಸಿಸ್ ಪ್ರತಿಷ್ಠಾನವನ್ನು ಮುನ್ನಡೆಸಿದ ಎಂಜಿನಿಯರ್ ಮತ್ತು ಲೇಖಕಿ.', 'Born in Shiggaon. Engineer and author who led the Infosys Foundation.', 'Sudha Murty'),
        k('ಬ್ಯಾಡಗಿ ಮೆಣಸಿನಕಾಯಿ', 'Byadagi chilli', 'ಗಾಢ ಕೆಂಪು ಬಣ್ಣಕ್ಕೆ ಹೆಸರಾದ ತಳಿ; ಬ್ಯಾಡಗಿಯಲ್ಲಿ ದೊಡ್ಡ ಮಾರುಕಟ್ಟೆಯಿದೆ.', 'A variety known for its deep red colour, with a large market at Byadgi.', 'Byadagi chilli'),
    ],
    Belagavi: [
        p('ಲಕ್ಷ್ಮಣರಾವ್ ಕಿರ್ಲೋಸ್ಕರ್', 'Laxmanrao Kirloskar', 'ಗುರ್ಲಹೊಸೂರಿನಲ್ಲಿ ಜನನ (೧೮೬೯); ಕಿರ್ಲೋಸ್ಕರ್ ಸಮೂಹದ ಸ್ಥಾಪಕ.', 'Born in Gurlahosur in 1869. Founder of the Kirloskar Group.', 'Laxmanrao Kirloskar'),
        p('ಅರವಿಂದ ಮೆಳ್ಳಿಗೇರಿ', 'Aravind Melligeri', 'ಹತ್ತರಗಿಯಲ್ಲಿ ಏಕಸ್ ವಿಮಾನ ಬಿಡಿಭಾಗ ಕೈಗಾರಿಕಾ ವಲಯ ಕಟ್ಟಿದರು.', 'Built the Aequs aircraft-parts industrial zone at Hattargi.'),
    ],
    Vijayapura: [
        k('ವಿಜಯಪುರದ ದ್ರಾಕ್ಷಿ ಮತ್ತು ಒಣದ್ರಾಕ್ಷಿ', 'Vijayapura grapes and raisins', 'ರಾಜ್ಯದ ಪ್ರಮುಖ ದ್ರಾಕ್ಷಿ ಮತ್ತು ಒಣದ್ರಾಕ್ಷಿ ಉತ್ಪಾದನಾ ಪ್ರದೇಶ.', 'A leading grape and raisin growing area of the state.'),
        c('ಕೂಡಗಿ ಉಷ್ಣ ವಿದ್ಯುತ್ ಕೇಂದ್ರ', 'Kudgi power station', 'ಬಸವನಬಾಗೇವಾಡಿ ತಾಲ್ಲೂಕಿನಲ್ಲಿರುವ ಎನ್‌ಟಿಪಿಸಿ ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಕೇಂದ್ರ.', 'NTPC coal power station in Basavana Bagewadi taluk.', 'Kudgi Super Thermal Power Station'),
    ],
    Bagalkote: [
        k('ಇಳಕಲ್ ಸೀರೆ', 'Ilkal sari', 'ಇಳಕಲ್ ಪಟ್ಟಣದ ಸಾಂಪ್ರದಾಯಿಕ ಕೈಮಗ್ಗದ ಸೀರೆ.', 'Traditional handloom sari from the town of Ilkal.', 'Ilkal sari'),
        k('ಗುಳೇದಗುಡ್ಡ ಖಣ', 'Guledgudda khana', 'ಸಾಂಪ್ರದಾಯಿಕ ಕುಪ್ಪಸಕ್ಕೆ ಬಳಸುವ ಕೈಮಗ್ಗದ ಬಟ್ಟೆ.', 'Handloom cloth woven for traditional blouses.'),
    ],
    Kalaburagi: [
        k('ಕಲಬುರಗಿ ತೊಗರಿ ಬೇಳೆ', 'Kalaburagi tur dal', 'GI ಮಾನ್ಯತೆ ಪಡೆದ ತೊಗರಿ ಬೇಳೆ.', 'Pigeon pea dal with a GI tag.'),
        c('ಸೇಡಂ ಮತ್ತು ವಾಡಿ ಸಿಮೆಂಟ್', 'Sedam and Wadi cement', 'ಸುಣ್ಣಕಲ್ಲಿನ ನಿಕ್ಷೇಪಗಳ ಸುತ್ತ ಬೆಳೆದ ಸಿಮೆಂಟ್ ಕಾರ್ಖಾನೆಗಳು.', 'Cement plants that grew around limestone deposits.'),
    ],
    Yadgir: [
        c('ಕಡೇಚೂರು ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ', 'Kadechur industrial area', 'ಔಷಧ ಮತ್ತು ರಾಸಾಯನಿಕ ಘಟಕಗಳಿಗಾಗಿ ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ ಪ್ರದೇಶ.', 'Developed for pharmaceutical and chemical units.'),
        k('ಹತ್ತಿ ಮತ್ತು ತೊಗರಿ', 'Cotton and tur', 'ಜಿಲ್ಲೆಯ ಪ್ರಮುಖ ವಾಣಿಜ್ಯ ಬೆಳೆಗಳು.', 'The main commercial crops of the district.'),
    ],
    Raichur: [
        c('ಹಟ್ಟಿ ಚಿನ್ನದ ಗಣಿ', 'Hutti Gold Mines', 'ದೇಶದಲ್ಲಿ ಗಣಿಯಿಂದ ಚಿನ್ನ ತೆಗೆಯುವ ಕೆಲವೇ ಕಂಪನಿಗಳಲ್ಲಿ ಒಂದು.', 'One of very few companies that mine gold in India.', 'Hutti Gold Mines Limited'),
        c('ರಾಯಚೂರು ಉಷ್ಣ ವಿದ್ಯುತ್ ಕೇಂದ್ರ', 'Raichur Thermal Power Station', 'ಶಕ್ತಿನಗರದಲ್ಲಿರುವ ಕಲ್ಲಿದ್ದಲು ಆಧಾರಿತ ವಿದ್ಯುತ್ ಕೇಂದ್ರ.', 'Coal-fired power station at Shaktinagar.', 'Raichur Thermal Power Station'),
    ],
    Koppal: [
        k('ಕಿನ್ನಾಳ ಕಲೆ', 'Kinnal craft', 'ಮರದ ಗೊಂಬೆ ಮತ್ತು ದೇವರ ಮೂರ್ತಿಗಳ ಕಲೆ; GI ಮಾನ್ಯತೆ.', 'Wooden toys and religious figures; GI tagged.', 'Kinnal craft'),
        c('ಕಿರ್ಲೋಸ್ಕರ್ ಫೆರಸ್', 'Kirloskar Ferrous', 'ಬೇವಿನಹಳ್ಳಿಯಲ್ಲಿರುವ ಬೀಡು ಕಬ್ಬಿಣ ಮತ್ತು ಎರಕದ ಕಾರ್ಖಾನೆ.', 'Pig iron and castings plant at Bevinahalli.'),
    ],
    Ballari: [
        c('ಜೆಎಸ್‌ಡಬ್ಲ್ಯು ವಿಜಯನಗರ ಉಕ್ಕು ಕಾರ್ಖಾನೆ', 'JSW Vijayanagar steel works', 'ತೋರಣಗಲ್ಲಿನಲ್ಲಿರುವ, ದೇಶದ ಅತಿ ದೊಡ್ಡ ಉಕ್ಕು ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಒಂದು.', 'At Toranagallu, one of the largest steel plants in India.', 'JSW Steel'),
        k('ಬಳ್ಳಾರಿ ಜೀನ್ಸ್', 'Ballari jeans', 'ನೂರಾರು ಸಣ್ಣ ಘಟಕಗಳಲ್ಲಿ ಹೊಲಿಯುವ ಜೀನ್ಸ್ ಉದ್ಯಮ.', 'Denim stitched in hundreds of small units.'),
    ],
    Vijayanagara: [
        c('ಹೊಸಪೇಟೆ ಉಕ್ಕು ಮತ್ತು ಗಣಿಗಾರಿಕೆ', 'Hosapete steel and mining', "ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತಿರುವ ಕೈಗಾರಿಕಾ ನಗರ; 'ಉಕ್ಕಿನ ನಗರ' ಎಂಬ ಹೆಸರಿದೆ.", "A fast-growing industrial city, known as a 'steel city'.", 'Hospet'),
        c('ತುಂಗಭದ್ರಾ ಅಣೆಕಟ್ಟು', 'Tungabhadra Dam', 'ನೀರಾವರಿ ಮತ್ತು ವಿದ್ಯುತ್ ನೀಡುವ, ಕಲ್ಲಿನ ಗಾರೆಯಿಂದ ಕಟ್ಟಿದ ಬೃಹತ್ ಅಣೆಕಟ್ಟು.', 'A large stone masonry dam that supplies irrigation and power.', 'Tungabhadra Dam'),
    ],
    Bidar: [
        k('ಬಿದ್ರಿ ಕಲೆ', 'Bidriware', 'ಬೆಳ್ಳಿ ಕುಸುರಿಯ ಕಪ್ಪು ಲೋಹದ ಕಲೆ; ೨೦೦೬ರಲ್ಲಿ GI ಮಾನ್ಯತೆ.', 'Black metalwork inlaid with silver; GI tag in 2006.', 'Bidriware'),
        c('ಕೊಳಾರ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ', 'Kolhar industrial area', 'ಬೀದರ್ ಬಳಿಯ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ.', 'An industrial area near Bidar city.'),
    ],
};
