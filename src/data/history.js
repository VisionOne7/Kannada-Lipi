/**
 * History of Karnataka, oldest first, grouped into eras.
 * Every text is [Kannada, English].
 *   span      first and last year, for the "who ruled when" chart (kingdoms only)
 *   events    [when, what happened]; early years are approximate
 *   districts slugs of district pages where the places can be seen today
 */
export const ERAS = [
    {
        id: 'early', name: ['ಆರಂಭ ಕಾಲ', 'Earliest times'], period: ['ಕ್ರಿ.ಶ. ೩ನೇ ಶತಮಾನದವರೆಗೆ', 'Up to the 3rd century CE'],
        entries: [
            {
                id: 'prehistory', name: ['ಶಿಲಾಯುಗ', 'The Stone Age'], period: ['ಇತಿಹಾಸಪೂರ್ವ ಕಾಲ', 'Before written history'],
                text: ['ಬರಹ ಬರುವ ಮೊದಲೇ ಇಲ್ಲಿ ಜನ ವಾಸವಿದ್ದರು. ಅವರು ಬಳಸಿದ ಕಲ್ಲಿನ ಉಪಕರಣ, ಮನೆ ಮತ್ತು ಸಮಾಧಿಗಳ ಕುರುಹುಗಳು ಉತ್ತರ ಕರ್ನಾಟಕದಲ್ಲಿ ಸಿಕ್ಕಿವೆ.', 'People lived here long before writing. Their stone tools, homes and graves have been found across north Karnataka.'],
                events: [
                    [['ಇಸಾಂಪುರ', 'Isampur'], ['ಯಾದಗಿರಿ ಜಿಲ್ಲೆಯ ಈ ಸ್ಥಳದಲ್ಲಿ ಆದಿಮಾನವರು ಕಲ್ಲಿನ ಉಪಕರಣ ತಯಾರಿಸುತ್ತಿದ್ದರು.', 'Early humans quarried stone and made tools here, in Yadgir district.']],
                    [['ಸಂಗನಕಲ್ಲು', 'Sanganakallu'], ['ಬಳ್ಳಾರಿ ಬಳಿಯ ನವಶಿಲಾಯುಗದ ನೆಲೆ; ಕಲ್ಲಿನ ಉಪಕರಣ ಮತ್ತು ಬಂಡೆ ಚಿತ್ರಗಳು ಸಿಕ್ಕಿವೆ.', 'A Neolithic settlement near Ballari, with stone tools and rock art.']],
                    [['ಹಿರೇಬೆಣಕಲ್', 'Hirebenakal'], ['ಕೊಪ್ಪಳ ಜಿಲ್ಲೆಯ ಬೆಟ್ಟದ ಮೇಲೆ ನೂರಾರು ಬೃಹತ್ ಶಿಲಾ ಸಮಾಧಿಗಳಿವೆ.', 'Hundreds of great stone tombs stand on a hill in Koppal district.']],
                ],
                districts: ['yadgir', 'ballari', 'koppal'],
            },
            {
                id: 'ashoka', name: ['ಅಶೋಕ ಮತ್ತು ಶಾತವಾಹನರು', 'Ashoka and the Satavahanas'], period: ['ಕ್ರಿ.ಪೂ. ೩ - ಕ್ರಿ.ಶ. ೩ನೇ ಶತಮಾನ', '3rd century BCE to 3rd century CE'],
                ruler: ['ಅಶೋಕ, ಶಾತವಾಹನ ರಾಜರು', 'Ashoka, the Satavahana kings'],
                text: ['ಮೌರ್ಯ ಚಕ್ರವರ್ತಿ ಅಶೋಕನ ಶಾಸನಗಳು ಕರ್ನಾಟಕದ ಅತ್ಯಂತ ಹಳೆಯ ಬರಹಗಳು. ಮೌರ್ಯರ ನಂತರ ಶಾತವಾಹನರು ಆಳಿದರು, ಬೌದ್ಧ ಸ್ತೂಪಗಳು ಬೆಳೆದವು.', 'The edicts of the Maurya emperor Ashoka are the oldest writing found in Karnataka. The Satavahanas ruled after the Mauryas, and Buddhist stupas grew.'],
                events: [
                    [['ಮಸ್ಕಿ', 'Maski'], ['ರಾಯಚೂರು ಜಿಲ್ಲೆಯಲ್ಲಿ ೧೯೧೫ರಲ್ಲಿ ಸಿಕ್ಕ ಶಾಸನದಲ್ಲಿ ‘ಅಶೋಕ’ ಎಂಬ ಹೆಸರಿದೆ. ‘ದೇವಾನಾಂಪ್ರಿಯ’ ಎಂದರೆ ಅಶೋಕನೇ ಎಂದು ಇದರಿಂದ ತಿಳಿಯಿತು.', 'An edict found in 1915 in Raichur district carries the name Ashoka. It proved that the king called Devanampiya was Ashoka.']],
                    [['ಬ್ರಹ್ಮಗಿರಿ', 'Brahmagiri'], ['ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆಯಲ್ಲಿ ಅಶೋಕನ ಇನ್ನೊಂದು ಬಂಡೆ ಶಾಸನವಿದೆ.', 'Another of Ashoka’s rock edicts is in Chitradurga district.']],
                    [['ಕನಗನಹಳ್ಳಿ', 'Kanaganahalli'], ['ಕಲಬುರಗಿ ಜಿಲ್ಲೆಯ ಸನ್ನತಿ ಬಳಿಯ ಸ್ತೂಪದಲ್ಲಿ ಅಶೋಕನ ಹೆಸರು ಕೆತ್ತಿದ ಶಿಲ್ಪ ಸಿಕ್ಕಿದೆ.', 'A stupa near Sannati in Kalaburagi district has a carving labelled as King Ashoka.']],
                ],
                districts: ['raichur', 'chitradurga', 'kalaburagi'],
            },
        ],
    },
    {
        id: 'kingdoms', name: ['ಕನ್ನಡ ರಾಜ್ಯಗಳು', 'The Kannada kingdoms'], period: ['೪ - ೧೪ನೇ ಶತಮಾನ', '4th to 14th century'],
        entries: [
            {
                id: 'kadamba', name: ['ಬನವಾಸಿ ಕದಂಬರು', 'Kadambas of Banavasi'], span: [345, 540], approx: true, photo: 't-banavasi',
                capital: ['ಬನವಾಸಿ', 'Banavasi'], ruler: ['ಮಯೂರಶರ್ಮ', 'Mayurasharma'],
                text: ['ಈ ನೆಲದಲ್ಲೇ ಹುಟ್ಟಿ ಬೆಳೆದ ಮೊದಲ ದೊಡ್ಡ ರಾಜವಂಶ. ಆಡಳಿತದಲ್ಲಿ ಕನ್ನಡ ಬಳಸಿದ ಮೊದಲ ರಾಜರೂ ಇವರೇ.', 'The first major dynasty to rise from this land, and the first to use Kannada in administration.'],
                events: [
                    [['ಸು. ೩೪೫', 'c. 345'], ['ತಾಳಗುಂದದ ಮಯೂರಶರ್ಮ ಕಂಚಿಯಲ್ಲಿ ಅವಮಾನಗೊಂಡು, ಪಲ್ಲವರ ವಿರುದ್ಧ ಎದ್ದು ರಾಜ್ಯ ಕಟ್ಟಿದ ಎಂದು ತಾಳಗುಂದ ಶಾಸನ ಹೇಳುತ್ತದೆ.', 'Mayurasharma of Talagunda, insulted at Kanchi, rose against the Pallavas and founded a kingdom, says the Talagunda inscription.']],
                    [['ಸು. ೪೫೦', 'c. 450'], ['ಹಲ್ಮಿಡಿ ಶಾಸನ: ಕನ್ನಡದ ಅತ್ಯಂತ ಹಳೆಯ ಪೂರ್ಣ ಶಾಸನವೆಂದು ಪ್ರಸಿದ್ಧ.', 'The Halmidi inscription, widely known as the oldest full inscription in Kannada.']],
                ],
                districts: ['uttara-kannada', 'shivamogga', 'hassan'],
            },
            {
                id: 'ganga', name: ['ತಲಕಾಡಿನ ಗಂಗರು', 'Gangas of Talakad'], span: [350, 1000], approx: true, photo: 'w-gommateshwara',
                capital: ['ಕೋಲಾರ, ನಂತರ ತಲಕಾಡು', 'Kolar, then Talakad'], ruler: ['ಕೊಂಗುಣಿವರ್ಮ ಮಾಧವ', 'Konganivarma Madhava'],
                text: ['ದಕ್ಷಿಣ ಕರ್ನಾಟಕವನ್ನು ಸುಮಾರು ೬೫೦ ವರ್ಷ ಆಳಿದರು. ಜೈನ ಧರ್ಮ, ಕನ್ನಡ ಸಾಹಿತ್ಯ ಮತ್ತು ಕೆರೆಗಳ ನಿರ್ಮಾಣಕ್ಕೆ ಪ್ರೋತ್ಸಾಹ ನೀಡಿದರು.', 'They ruled south Karnataka for about 650 years, and supported Jainism, Kannada writing and the building of lakes.'],
                events: [
                    [['ಸು. ೩೫೦', 'c. 350'], ['ಕೊಂಗುಣಿವರ್ಮ ಮಾಧವ ಕೋಲಾರದಲ್ಲಿ ರಾಜ್ಯ ಸ್ಥಾಪಿಸಿದ.', 'Konganivarma Madhava founded the kingdom at Kolar.']],
                    [['ಸು. ೯೮೧', 'c. 981'], ['ಮಂತ್ರಿ ಚಾವುಂಡರಾಯ ಶ್ರವಣಬೆಳಗೊಳದಲ್ಲಿ ಗೊಮ್ಮಟೇಶ್ವರನ ಏಕಶಿಲಾ ಮೂರ್ತಿ ಮಾಡಿಸಿದ.', 'The minister Chavundaraya had the Gommateshwara statue carved from a single rock at Shravanabelagola.']],
                    [['ಸು. ೧೦೦೦', 'c. 1000'], ['ಚೋಳರು ಗಂಗವಾಡಿಯನ್ನು ಗೆದ್ದರು.', 'The Cholas conquered the Ganga country.']],
                ],
                districts: ['kolar', 'mysuru', 'hassan'],
            },
            {
                id: 'badami', name: ['ಬಾದಾಮಿ ಚಾಲುಕ್ಯರು', 'Chalukyas of Badami'], span: [543, 753], photo: 'w-pattadakal',
                capital: ['ಬಾದಾಮಿ (ವಾತಾಪಿ)', 'Badami (Vatapi)'], ruler: ['ಇಮ್ಮಡಿ ಪುಲಕೇಶಿ', 'Pulakeshin II'],
                text: ['ದಖ್ಖನ್ ಪ್ರಸ್ಥಭೂಮಿಯ ಬಹುಭಾಗವನ್ನು ಒಂದೇ ಆಳ್ವಿಕೆಗೆ ತಂದರು. ಬಾದಾಮಿ, ಐಹೊಳೆ ಮತ್ತು ಪಟ್ಟದಕಲ್ಲಿನಲ್ಲಿ ದೇವಾಲಯ ಕಟ್ಟುವ ಹೊಸ ಶೈಲಿ ಬೆಳೆಸಿದರು.', 'They brought most of the Deccan under one rule, and developed a new style of temple at Badami, Aihole and Pattadakal.'],
                events: [
                    [['೫೪೩', '543'], ['ಒಂದನೇ ಪುಲಕೇಶಿ ಬಾದಾಮಿಯಲ್ಲಿ ಕೋಟೆ ಕಟ್ಟಿಸಿದ.', 'Pulakeshin I fortified Badami.']],
                    [['೭ನೇ ಶತಮಾನ', '7th century'], ['ಇಮ್ಮಡಿ ಪುಲಕೇಶಿ ಉತ್ತರದ ಚಕ್ರವರ್ತಿ ಹರ್ಷನನ್ನು ನರ್ಮದಾ ನದಿ ದಾಟದಂತೆ ತಡೆದ.', 'Pulakeshin II stopped the northern emperor Harsha at the Narmada.']],
                    [['೬೩೪', '634'], ['ಕವಿ ರವಿಕೀರ್ತಿ ಪುಲಕೇಶಿಯ ಸಾಧನೆಗಳನ್ನು ಐಹೊಳೆ ಶಾಸನದಲ್ಲಿ ಬರೆದ.', 'The poet Ravikirti recorded the king’s deeds in the Aihole inscription.']],
                    [['ಸು. ೭೪೦', 'c. 740'], ['ರಾಣಿ ಲೋಕಮಹಾದೇವಿ ಪಟ್ಟದಕಲ್ಲಿನ ವಿರೂಪಾಕ್ಷ ದೇವಾಲಯ ಕಟ್ಟಿಸಿದಳು. ಪಟ್ಟದಕಲ್ಲು ೧೯೮೭ರಿಂದ ಯುನೆಸ್ಕೋ ವಿಶ್ವ ಪರಂಪರೆಯ ತಾಣ.', 'Queen Lokamahadevi built the Virupaksha temple at Pattadakal, a UNESCO World Heritage Site since 1987.']],
                ],
                districts: ['bagalkote'],
            },
            {
                id: 'rashtrakuta', name: ['ರಾಷ್ಟ್ರಕೂಟರು', 'Rashtrakutas'], span: [753, 982], photo: 't-ellora',
                capital: ['ಮಾನ್ಯಖೇಟ (ಮಳಖೇಡ)', 'Manyakheta (Malkhed)'], ruler: ['ಅಮೋಘವರ್ಷ ನೃಪತುಂಗ', 'Amoghavarsha Nripatunga'],
                text: ['ಇವರ ಸಾಮ್ರಾಜ್ಯ ಉತ್ತರ ಭಾರತದವರೆಗೆ ಹರಡಿತ್ತು. ಕನ್ನಡ ಸಾಹಿತ್ಯ ಗ್ರಂಥರೂಪದಲ್ಲಿ ಬೆಳೆದದ್ದು ಈ ಕಾಲದಲ್ಲೇ.', 'Their campaigns reached north India, and Kannada literature took the form of books in their time.'],
                events: [
                    [['೭೫೩', '753'], ['ದಂತಿದುರ್ಗ ಬಾದಾಮಿ ಚಾಲುಕ್ಯರನ್ನು ಸೋಲಿಸಿ ಸಾಮ್ರಾಜ್ಯ ಸ್ಥಾಪಿಸಿದ.', 'Dantidurga defeated the Badami Chalukyas and founded the empire.']],
                    [['೮ನೇ ಶತಮಾನ', '8th century'], ['ಒಂದನೇ ಕೃಷ್ಣನ ಕಾಲದಲ್ಲಿ ಎಲ್ಲೋರಾದ ಕೈಲಾಸ ದೇವಾಲಯವನ್ನು ಒಂದೇ ಬಂಡೆಯಲ್ಲಿ ಕೊರೆಯಲಾಯಿತು.', 'The Kailasa temple at Ellora was cut out of a single rock under Krishna I.']],
                    [['೮೧೪-೮೭೮', '814 to 878'], ['ಅಮೋಘವರ್ಷನ ಆಳ್ವಿಕೆ. ಲಭ್ಯವಿರುವ ಅತ್ಯಂತ ಹಳೆಯ ಕನ್ನಡ ಗ್ರಂಥ ‘ಕವಿರಾಜಮಾರ್ಗ’ ಈ ಕಾಲದ್ದು.', 'The reign of Amoghavarsha. Kavirajamarga, the oldest surviving Kannada book, is from this time.']],
                    [['ಸು. ೯೪೧', 'c. 941'], ['ಆದಿಕವಿ ಪಂಪ ‘ಆದಿಪುರಾಣ’ ಮತ್ತು ‘ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ’ ಬರೆದ. ಇವನ ಆಶ್ರಯದಾತ ಅರಿಕೇಸರಿ ರಾಷ್ಟ್ರಕೂಟರ ಸಾಮಂತ.', 'The poet Pampa wrote Adipurana and Vikramarjuna Vijaya. His patron Arikesari was a Rashtrakuta vassal.']],
                ],
                districts: ['kalaburagi'],
            },
            {
                id: 'kalyani', name: ['ಕಲ್ಯಾಣ ಚಾಲುಕ್ಯರು', 'Chalukyas of Kalyana'], span: [973, 1189], photo: 'd-gadag',
                capital: ['ಕಲ್ಯಾಣ (ಬಸವಕಲ್ಯಾಣ)', 'Kalyana (Basavakalyan)'], ruler: ['ಆರನೇ ವಿಕ್ರಮಾದಿತ್ಯ', 'Vikramaditya VI'],
                text: ['ಎರಡು ಶತಮಾನ ಪಶ್ಚಿಮ ದಖ್ಖನ್ ಆಳಿದರು. ಲಕ್ಕುಂಡಿ, ಇಟಗಿಯಂತಹ ಕಡೆ ಇವರ ಕಾಲದ ಸೂಕ್ಷ್ಮ ಕೆತ್ತನೆಯ ದೇವಾಲಯಗಳಿವೆ.', 'They ruled the western Deccan for two centuries. Finely carved temples from their time stand at Lakkundi and Itagi.'],
                events: [
                    [['೯೭೩', '973'], ['ಇಮ್ಮಡಿ ತೈಲಪ ರಾಷ್ಟ್ರಕೂಟರನ್ನು ಸೋಲಿಸಿ ಚಾಲುಕ್ಯ ಆಳ್ವಿಕೆಯನ್ನು ಮತ್ತೆ ತಂದ.', 'Tailapa II defeated the Rashtrakutas and restored Chalukya rule.']],
                    [['೧೦೭೬-೧೧೨೬', '1076 to 1126'], ['ಆರನೇ ವಿಕ್ರಮಾದಿತ್ಯ ೫೦ ವರ್ಷ ಆಳಿ, ‘ಚಾಲುಕ್ಯ ವಿಕ್ರಮ ಶಕೆ’ ಆರಂಭಿಸಿದ. ಇವನ ಆಸ್ಥಾನದ ವಿಜ್ಞಾನೇಶ್ವರ ಕಾನೂನು ಗ್ರಂಥ ‘ಮಿತಾಕ್ಷರ’ ಬರೆದ.', 'Vikramaditya VI ruled for 50 years and began the Chalukya Vikrama era. Vijnaneshwara of his court wrote the law book Mitakshara.']],
                ],
                districts: ['bidar', 'gadag', 'koppal'],
            },
            {
                id: 'sharana', name: ['ಶರಣ ಚಳವಳಿ', 'The Sharana movement'], period: ['೧೨ನೇ ಶತಮಾನ', '12th century'], photo: 'p-basavanna',
                capital: ['ಕಲ್ಯಾಣ', 'Kalyana'], ruler: ['ಕಳಚುರಿ ಬಿಜ್ಜಳ', 'Bijjala of the Kalachuris'],
                text: ['ಜಾತಿ ಮತ್ತು ಲಿಂಗ ಭೇದವನ್ನು ಪ್ರಶ್ನಿಸಿದ ಸಾಮಾಜಿಕ ಚಳವಳಿ. ಎಲ್ಲರಿಗೂ ಅರ್ಥವಾಗುವ ಸರಳ ಕನ್ನಡದ ವಚನಗಳು ಇದರ ದನಿಯಾದವು.', 'A social movement that questioned divisions of caste and gender. Its voice was the vachana, a short verse in simple Kannada that anyone could follow.'],
                events: [
                    [['೧೧೫೭', '1157'], ['ಚಾಲುಕ್ಯರ ಸಾಮಂತ ಬಿಜ್ಜಳ ಅಧಿಕಾರ ಹಿಡಿದ. ಬಸವಣ್ಣ ಅವನ ಮಂತ್ರಿಯಾದ.', 'Bijjala, a Chalukya vassal, took power. Basavanna became his minister.']],
                    [['ಅನುಭವ ಮಂಟಪ', 'Anubhava Mantapa'], ['ಬಸವಣ್ಣ, ಅಲ್ಲಮಪ್ರಭು, ಅಕ್ಕಮಹಾದೇವಿ ಮತ್ತು ಹಲವು ಕಾಯಕದ ಶರಣರು ಸೇರಿ ಚರ್ಚಿಸುತ್ತಿದ್ದ ಸಭೆ.', 'The assembly where Basavanna, Allama Prabhu, Akka Mahadevi and sharanas of many trades met and debated.']],
                    [['೧೧೬೭', '1167'], ['ಸಂಘರ್ಷದ ನಡುವೆ ಬಿಜ್ಜಳನ ಹತ್ಯೆಯಾಯಿತು, ಶರಣರು ಕಲ್ಯಾಣದಿಂದ ಚದುರಿದರು.', 'Bijjala was assassinated amid conflict, and the sharanas scattered from Kalyana.']],
                ],
                districts: ['bidar', 'bagalkote'],
            },
            {
                id: 'hoysala', name: ['ಹೊಯ್ಸಳರು', 'Hoysalas'], span: [1026, 1343], approx: true, photo: 'w-belur',
                capital: ['ಬೇಲೂರು, ನಂತರ ದ್ವಾರಸಮುದ್ರ (ಹಳೇಬೀಡು)', 'Belur, then Dwarasamudra (Halebidu)'], ruler: ['ವಿಷ್ಣುವರ್ಧನ', 'Vishnuvardhana'],
                text: ['ಮಲೆನಾಡಿನಿಂದ ಬಂದು ದಕ್ಷಿಣದ ದೊಡ್ಡ ಶಕ್ತಿಯಾದರು. ನಕ್ಷತ್ರಾಕಾರದ ಜಗಲಿ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಶಿಲ್ಪಗಳು ಇವರ ದೇವಾಲಯಗಳ ಗುರುತು.', 'They came from the hills and became a great southern power. Star-shaped platforms and fine sculpture mark their temples.'],
                events: [
                    [['೧೧೧೬', '1116'], ['ವಿಷ್ಣುವರ್ಧನ ಚೋಳರಿಂದ ತಲಕಾಡನ್ನು ಗೆದ್ದು ‘ತಲಕಾಡುಗೊಂಡ’ ಎಂಬ ಬಿರುದು ಪಡೆದ.', 'Vishnuvardhana took Talakad from the Cholas and the title Talakadugonda.']],
                    [['೧೧೧೭', '1117'], ['ಬೇಲೂರಿನ ಚೆನ್ನಕೇಶವ ದೇವಾಲಯದ ಪ್ರತಿಷ್ಠೆ. ಹಳೇಬೀಡಿನ ಹೊಯ್ಸಳೇಶ್ವರ ಸುಮಾರು ೧೧೨೧ರಲ್ಲಿ ಆರಂಭ.', 'The Chennakeshava temple at Belur was consecrated. Work on the Hoysaleswara at Halebidu began about 1121.']],
                    [['೧೨೫೮', '1258'], ['ಸೇನಾಧಿಪತಿ ಸೋಮನಾಥ ಸೋಮನಾಥಪುರದ ಕೇಶವ ದೇವಾಲಯ ಕಟ್ಟಿಸಿದ.', 'The general Somanatha built the Keshava temple at Somanathapura.']],
                    [['೨೦೨೩', '2023'], ['ಈ ಮೂರೂ ದೇವಾಲಯಗಳು ಯುನೆಸ್ಕೋ ವಿಶ್ವ ಪರಂಪರೆಯ ಪಟ್ಟಿಗೆ ಸೇರಿದವು.', 'All three temples joined the UNESCO World Heritage list.']],
                ],
                districts: ['hassan', 'mysuru'],
            },
        ],
    },
    {
        id: 'empires', name: ['ವಿಜಯನಗರ ಮತ್ತು ಸುಲ್ತಾನರು', 'Vijayanagara and the sultanates'], period: ['೧೪ - ೧೮ನೇ ಶತಮಾನ', '14th to 18th century'],
        entries: [
            {
                id: 'vijayanagara', name: ['ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ', 'Vijayanagara empire'], span: [1336, 1646], photo: 'w-hampi',
                capital: ['ವಿಜಯನಗರ (ಹಂಪಿ)', 'Vijayanagara (Hampi)'], ruler: ['ಶ್ರೀಕೃಷ್ಣದೇವರಾಯ', 'Krishnadevaraya'],
                text: ['ದಕ್ಷಿಣ ಭಾರತದ ಬಹುಭಾಗವನ್ನು ಆಳಿದ ಸಾಮ್ರಾಜ್ಯ. ವ್ಯಾಪಾರ, ಸಾಹಿತ್ಯ, ಸಂಗೀತ ಮತ್ತು ಶಿಲ್ಪಕಲೆ ಬೆಳೆದವು. ಪುರಂದರದಾಸರು ಮತ್ತು ಕನಕದಾಸರು ಈ ಕಾಲದವರು.', 'An empire that ruled most of south India. Trade, literature, music and sculpture grew. The saint-poets Purandaradasa and Kanakadasa belong to this time.'],
                events: [
                    [['೧೩೩೬', '1336'], ['ಸಹೋದರರಾದ ಹರಿಹರ ಮತ್ತು ಬುಕ್ಕ (ಹಕ್ಕ-ಬುಕ್ಕ) ತುಂಗಭದ್ರಾ ದಡದಲ್ಲಿ ರಾಜ್ಯ ಸ್ಥಾಪಿಸಿದರು.', 'The brothers Harihara and Bukka founded the kingdom on the Tungabhadra.']],
                    [['೧೫೦೯-೧೫೨೯', '1509 to 1529'], ['ಕೃಷ್ಣದೇವರಾಯನ ಆಳ್ವಿಕೆ: ಸಾಮ್ರಾಜ್ಯದ ಅತ್ಯುನ್ನತ ಕಾಲ.', 'The reign of Krishnadevaraya, when the empire was at its height.']],
                    [['೧೫೩೭', '1537'], ['ವಿಜಯನಗರದ ಸಾಮಂತ ಕೆಂಪೇಗೌಡ ಬೆಂಗಳೂರು ಕೋಟೆ ಮತ್ತು ಪೇಟೆ ಕಟ್ಟಿಸಿದ.', 'Kempegowda, a Vijayanagara chieftain, built the fort and market town of Bengaluru.']],
                    [['೧೫೬೫', '1565'], ['ತಾಳಿಕೋಟೆ ಯುದ್ಧದಲ್ಲಿ ದಖ್ಖನ್ ಸುಲ್ತಾನರ ಒಕ್ಕೂಟಕ್ಕೆ ಸೋಲು. ಹಂಪಿ ಹಾಳಾಯಿತು, ಸಾಮ್ರಾಜ್ಯ ಕುಗ್ಗುತ್ತಾ ೧೬೪೬ರವರೆಗೆ ಉಳಿಯಿತು.', 'Defeat by the allied Deccan sultanates at Talikota. Hampi was ruined, and a shrinking empire lasted until 1646.']],
                ],
                districts: ['vijayanagara', 'bengaluru-urban'],
            },
            {
                id: 'bahmani', name: ['ಬಹಮನಿ ಸುಲ್ತಾನರು', 'Bahmani sultanate'], span: [1347, 1527], photo: 'd-bidar',
                capital: ['ಕಲಬುರಗಿ, ನಂತರ ಬೀದರ್', 'Kalaburagi, then Bidar'], ruler: ['ಒಂದನೇ ಅಹ್ಮದ್ ಶಾ', 'Ahmad Shah I'],
                text: ['ದಖ್ಖನ್‌ನ ಮೊದಲ ಸ್ವತಂತ್ರ ಸುಲ್ತಾನರ ರಾಜ್ಯ. ಪರ್ಷಿಯಾದ ಶೈಲಿ ಸ್ಥಳೀಯ ಕಲೆಯೊಂದಿಗೆ ಬೆರೆಯಿತು; ಬೀದರ್‌ನ ಬಿದ್ರಿ ಕಲೆ ಇಂದಿಗೂ ಉಳಿದಿದೆ.', 'The first independent sultanate of the Deccan. Persian styles mixed with local art, and Bidar’s Bidri metalwork is still made today.'],
                events: [
                    [['೧೩೪೭', '1347'], ['ಕಲಬುರಗಿ ರಾಜಧಾನಿಯಾಗಿ ರಾಜ್ಯ ಆರಂಭ. ನಂತರ ಒಂದನೇ ಅಹ್ಮದ್ ಶಾ ರಾಜಧಾನಿಯನ್ನು ಬೀದರ್‌ಗೆ ಸಾಗಿಸಿದ.', 'The sultanate began with Kalaburagi as capital. Ahmad Shah I later moved it to Bidar.']],
                    [['ಸು. ೧೪೭೨', 'c. 1472'], ['ಮಂತ್ರಿ ಮಹಮೂದ್ ಗವಾನ್ ಬೀದರ್‌ನಲ್ಲಿ ದೊಡ್ಡ ವಿದ್ಯಾಲಯ (ಮದ್ರಸಾ) ಕಟ್ಟಿಸಿದ.', 'The minister Mahmud Gawan built a great college (madrasa) at Bidar.']],
                    [['೧೫೨೭ರ ಹೊತ್ತಿಗೆ', 'By 1527'], ['ರಾಜ್ಯ ಒಡೆದು ಬಿಜಾಪುರ, ಬೀದರ್ ಸೇರಿ ಐದು ಸುಲ್ತಾನರ ರಾಜ್ಯಗಳಾದವು.', 'It had split into five sultanates, including Bijapur and Bidar.']],
                ],
                districts: ['kalaburagi', 'bidar'],
            },
            {
                id: 'adilshahi', name: ['ಬಿಜಾಪುರದ ಆದಿಲ್ ಶಾಹಿಗಳು', 'Adil Shahis of Bijapur'], span: [1490, 1686], photo: 'w-gol-gumbaz',
                capital: ['ಬಿಜಾಪುರ (ವಿಜಯಪುರ)', 'Bijapur (Vijayapura)'], ruler: ['ಇಮ್ಮಡಿ ಇಬ್ರಾಹಿಂ ಆದಿಲ್ ಶಾ', 'Ibrahim Adil Shah II'],
                text: ['ಉತ್ತರ ಕರ್ನಾಟಕವನ್ನು ಸುಮಾರು ೨೦೦ ವರ್ಷ ಆಳಿದರು. ಸಂಗೀತ, ಚಿತ್ರಕಲೆ ಮತ್ತು ಭವ್ಯ ಕಟ್ಟಡಗಳಿಗೆ ಹೆಸರಾದರು.', 'They ruled north Karnataka for about 200 years, and were known for music, painting and grand buildings.'],
                events: [
                    [['೧೪೯೦', '1490'], ['ಯೂಸುಫ್ ಆದಿಲ್ ಶಾ ಬಹಮನಿಗಳಿಂದ ಬೇರೆಯಾಗಿ ರಾಜ್ಯ ಸ್ಥಾಪಿಸಿದ.', 'Yusuf Adil Shah broke away from the Bahmanis.']],
                    [['೧೫೮೦-೧೬೨೭', '1580 to 1627'], ['ಸಂಗೀತಪ್ರಿಯ ಇಮ್ಮಡಿ ಇಬ್ರಾಹಿಂ ಆಳ್ವಿಕೆ. ಇವನು ‘ಕಿತಾಬ್-ಎ-ನವರಸ್’ ಎಂಬ ಹಾಡುಗಳ ಪುಸ್ತಕ ಬರೆದ.', 'The reign of Ibrahim II, a lover of music who wrote the song book Kitab-e-Nauras.']],
                    [['೧೬೫೬', '1656'], ['ಮೊಹಮ್ಮದ್ ಆದಿಲ್ ಶಾನ ಸಮಾಧಿ ಗೋಲ ಗುಂಬಜ್ ಈ ಹೊತ್ತಿಗೆ ಪೂರ್ಣ. ಇದರ ಪಿಸುಗುಟ್ಟುವ ಗ್ಯಾಲರಿ ಪ್ರಸಿದ್ಧ.', 'Gol Gumbaz, the tomb of Muhammad Adil Shah, was built by about this year. It is famous for its whispering gallery.']],
                    [['೧೬೮೬', '1686'], ['ಮೊಘಲ್ ಚಕ್ರವರ್ತಿ ಔರಂಗಜೇಬ ಬಿಜಾಪುರವನ್ನು ವಶಪಡಿಸಿಕೊಂಡ.', 'The Mughal emperor Aurangzeb captured Bijapur.']],
                ],
                districts: ['vijayapura'],
            },
            {
                id: 'keladi', name: ['ಕೆಳದಿ ನಾಯಕರು', 'Nayakas of Keladi'], span: [1499, 1763], photo: 'd-shivamogga',
                capital: ['ಕೆಳದಿ, ಇಕ್ಕೇರಿ, ಬಿದನೂರು', 'Keladi, Ikkeri, then Bidanur'], ruler: ['ಶಿವಪ್ಪ ನಾಯಕ, ರಾಣಿ ಚೆನ್ನಮ್ಮ', 'Shivappa Nayaka, Rani Chennamma'],
                text: ['ವಿಜಯನಗರದ ಸಾಮಂತರಾಗಿ ಆರಂಭಿಸಿ, ನಂತರ ಮಲೆನಾಡು ಮತ್ತು ಕರಾವಳಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಆಳಿದರು.', 'They began as vassals of Vijayanagara, then ruled the hills and the coast on their own.'],
                events: [
                    [['೧೬೪೫-೧೬೬೦', '1645 to 1660'], ['ಶಿವಪ್ಪ ನಾಯಕನ ಆಳ್ವಿಕೆ. ಇವನ ‘ಶಿಸ್ತು’ ಭೂಕಂದಾಯ ಪದ್ಧತಿ ಹೆಸರುವಾಸಿ.', 'The reign of Shivappa Nayaka, remembered for the land tax system called Shistu.']],
                    [['೧೬೮೯', '1689'], ['ರಾಣಿ ಚೆನ್ನಮ್ಮ ಶಿವಾಜಿಯ ಮಗ ರಾಜಾರಾಮನಿಗೆ ಆಶ್ರಯ ಕೊಟ್ಟು, ಔರಂಗಜೇಬನ ಸೈನ್ಯವನ್ನು ಎದುರಿಸಿದಳು.', 'Rani Chennamma sheltered Rajaram, son of Shivaji, and faced Aurangzeb’s army.']],
                    [['೧೭೬೩', '1763'], ['ಹೈದರ್ ಅಲಿ ರಾಣಿ ವೀರಮ್ಮಾಜಿಯನ್ನು ಸೋಲಿಸಿ ಕೆಳದಿಯನ್ನು ಮೈಸೂರಿಗೆ ಸೇರಿಸಿದ.', 'Hyder Ali defeated Rani Virammaji and joined Keladi to Mysore.']],
                ],
                districts: ['shivamogga'],
            },
        ],
    },
    {
        id: 'mysore', name: ['ಮೈಸೂರು ಮತ್ತು ಬ್ರಿಟಿಷ್ ಆಡಳಿತ', 'Mysore and British rule'], period: ['೧೩೯೯ - ೧೯೪೭', '1399 to 1947'],
        entries: [
            {
                id: 'wadiyar', name: ['ಮೈಸೂರು ಒಡೆಯರು', 'Wadiyars of Mysore'], span: [1399, 1947], photo: 'd-mysuru',
                capital: ['ಮೈಸೂರು, ಶ್ರೀರಂಗಪಟ್ಟಣ', 'Mysuru, Srirangapatna'], ruler: ['ರಾಜ ಒಡೆಯರ್', 'Raja Wadiyar'],
                text: ['ವಿಜಯನಗರದ ಸಣ್ಣ ಸಾಮಂತ ರಾಜ್ಯವಾಗಿ ಆರಂಭವಾಗಿ, ದಕ್ಷಿಣದ ಪ್ರಮುಖ ಸಂಸ್ಥಾನವಾಯಿತು. ಮೈಸೂರು ದಸರಾ ಇವರ ಕೊಡುಗೆ.', 'A small vassal state of Vijayanagara that grew into a leading kingdom of the south. Mysuru Dasara is their legacy.'],
                events: [
                    [['೧೩೯೯', '1399'], ['ಸಂಪ್ರದಾಯದ ಪ್ರಕಾರ ಯದುರಾಯ ಒಡೆಯರ್ ವಂಶ ಸ್ಥಾಪಿಸಿದರು.', 'By tradition, Yaduraya founded the Wadiyar line.']],
                    [['೧೬೧೦', '1610'], ['ರಾಜ ಒಡೆಯರ್ ಶ್ರೀರಂಗಪಟ್ಟಣ ಪಡೆದು, ಅಲ್ಲಿ ದಸರಾ ಆಚರಣೆ ಆರಂಭಿಸಿದರು.', 'Raja Wadiyar gained Srirangapatna and began celebrating Dasara there.']],
                ],
                districts: ['mysuru', 'mandya'],
            },
            {
                id: 'tipu', name: ['ಹೈದರ್ ಅಲಿ ಮತ್ತು ಟಿಪ್ಪು ಸುಲ್ತಾನ್', 'Hyder Ali and Tipu Sultan'], period: ['೧೭೬೧ - ೧೭೯೯', '1761 to 1799'], photo: 'p-tipu',
                capital: ['ಶ್ರೀರಂಗಪಟ್ಟಣ', 'Srirangapatna'], ruler: ['ಹೈದರ್ ಅಲಿ, ಟಿಪ್ಪು ಸುಲ್ತಾನ್', 'Hyder Ali, Tipu Sultan'],
                text: ['ಸೇನಾಧಿಪತಿ ಹೈದರ್ ಅಲಿ ಮೈಸೂರಿನ ಅಧಿಕಾರ ಹಿಡಿದರು. ಅವರು ಮತ್ತು ಮಗ ಟಿಪ್ಪು ಈಸ್ಟ್ ಇಂಡಿಯಾ ಕಂಪನಿಯ ವಿರುದ್ಧ ನಾಲ್ಕು ಯುದ್ಧ ಮಾಡಿದರು.', 'The army commander Hyder Ali took power in Mysore. He and his son Tipu fought four wars against the East India Company.'],
                events: [
                    [['೧೭೬೧', '1761'], ['ಹೈದರ್ ಅಲಿ ರಾಜ್ಯದ ನಿಜವಾದ ಆಡಳಿತಗಾರರಾದರು.', 'Hyder Ali became the real ruler of the state.']],
                    [['೧೭೮೨', '1782'], ['ಟಿಪ್ಪು ಸುಲ್ತಾನ್ ಅಧಿಕಾರಕ್ಕೆ ಬಂದರು. ಕಬ್ಬಿಣದ ಕೊಳವೆಯ ರಾಕೆಟ್‌ಗಳನ್ನು ಇವರ ಸೈನ್ಯ ಬಳಸಿತು.', 'Tipu Sultan came to power. His army used rockets with iron tubes.']],
                    [['೪ ಮೇ ೧೭೯೯', '4 May 1799'], ['ಶ್ರೀರಂಗಪಟ್ಟಣದ ಯುದ್ಧದಲ್ಲಿ ಟಿಪ್ಪು ಮರಣ. ಬ್ರಿಟಿಷರು ಬಾಲಕ ಮುಮ್ಮಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್ ಅವರನ್ನು ರಾಜರನ್ನಾಗಿ ಮಾಡಿದರು.', 'Tipu died in the battle of Srirangapatna. The British placed the child Krishnaraja Wadiyar III on the throne.']],
                ],
                districts: ['mandya', 'bengaluru-rural'],
            },
            {
                id: 'kittur', name: ['ಕಿತ್ತೂರಿನ ಹೋರಾಟ', 'The Kittur uprising'], period: ['೧೮೨೪ - ೧೮೩೧', '1824 to 1831'], photo: 'p-chennamma',
                capital: ['ಕಿತ್ತೂರು', 'Kittur'], ruler: ['ರಾಣಿ ಚೆನ್ನಮ್ಮ', 'Rani Chennamma'],
                text: ['ದತ್ತು ಮಗನನ್ನು ಉತ್ತರಾಧಿಕಾರಿಯೆಂದು ಒಪ್ಪದ ಬ್ರಿಟಿಷರ ವಿರುದ್ಧ ರಾಣಿ ಚೆನ್ನಮ್ಮ ಶಸ್ತ್ರ ಹಿಡಿದರು. ಇದು ೧೮೫೭ರ ಹೋರಾಟಕ್ಕಿಂತ ೩೩ ವರ್ಷ ಮೊದಲು.', 'Rani Chennamma took up arms when the British refused to accept an adopted heir, 33 years before the revolt of 1857.'],
                events: [
                    [['೨೩ ಅಕ್ಟೋಬರ್ ೧೮೨೪', '23 October 1824'], ['ಮೊದಲ ಯುದ್ಧದಲ್ಲಿ ಕಿತ್ತೂರಿಗೆ ಗೆಲುವು; ಬ್ರಿಟಿಷ್ ಅಧಿಕಾರಿ ಥ್ಯಾಕರೆ ಹತರಾದರು.', 'Kittur won the first battle, in which the British officer Thackeray was killed.']],
                    [['೧೮೨೯', '1829'], ['ಎರಡನೇ ಯುದ್ಧದ ನಂತರ ಸೆರೆಯಾದ ಚೆನ್ನಮ್ಮ ಬೈಲಹೊಂಗಲದಲ್ಲಿ ನಿಧನರಾದರು.', 'Captured after a second battle, Chennamma died at Bailhongal.']],
                    [['೧೮೩೧', '1831'], ['ಹೋರಾಟ ಮುಂದುವರಿಸಿದ ಸಂಗೊಳ್ಳಿ ರಾಯಣ್ಣ ಅವರನ್ನು ನಂದಗಡದಲ್ಲಿ ಗಲ್ಲಿಗೇರಿಸಲಾಯಿತು.', 'Sangolli Rayanna, who carried on the fight, was hanged at Nandagad.']],
                ],
                districts: ['belagavi'],
            },
            {
                id: 'modern-mysore', name: ['ಆಧುನಿಕ ಮೈಸೂರು', 'Modern Mysore'], period: ['೧೮೩೧ - ೧೯೪೭', '1831 to 1947'], photo: 'p-visvesvaraya',
                capital: ['ಮೈಸೂರು, ಬೆಂಗಳೂರು', 'Mysuru, Bengaluru'], ruler: ['ನಾಲ್ವಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್', 'Krishnaraja Wadiyar IV'],
                text: ['ಶಿಕ್ಷಣ, ವಿದ್ಯುತ್, ನೀರಾವರಿ ಮತ್ತು ಕೈಗಾರಿಕೆಯಲ್ಲಿ ಮೈಸೂರು ಮಾದರಿ ಸಂಸ್ಥಾನವೆಂದು ಹೆಸರಾಯಿತು.', 'Mysore became known as a model state for education, electricity, irrigation and industry.'],
                events: [
                    [['೧೮೩೧-೧೮೮೧', '1831 to 1881'], ['ಬ್ರಿಟಿಷ್ ಕಮಿಷನರ್‌ಗಳ ಆಡಳಿತ. ೧೮೮೧ರಲ್ಲಿ ಅಧಿಕಾರ ಮತ್ತೆ ಒಡೆಯರಿಗೆ.', 'Rule by British commissioners. Power returned to the Wadiyars in 1881.']],
                    [['೧೯೦೨', '1902'], ['ಶಿವನಸಮುದ್ರದ ಜಲವಿದ್ಯುತ್ ಕೋಲಾರದ ಚಿನ್ನದ ಗಣಿಗೆ ತಲುಪಿತು.', 'Hydroelectric power from Shivanasamudra reached the Kolar gold mines.']],
                    [['೧೯೧೨-೧೯೧೮', '1912 to 1918'], ['ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ ದಿವಾನರು. ೧೯೧೬ರಲ್ಲಿ ಮೈಸೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ ಸ್ಥಾಪನೆ.', 'Sir M. Visvesvaraya served as Dewan. The University of Mysore was founded in 1916.']],
                ],
                districts: ['mysuru', 'mandya', 'kolar'],
            },
        ],
    },
    {
        id: 'state', name: ['ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಏಕೀಕರಣ', 'Freedom and unification'], period: ['೧೮೯೦ - ಇಂದು', '1890 to today'],
        entries: [
            {
                id: 'freedom', name: ['ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟ', 'The freedom struggle'], period: ['೧೯೨೪ - ೧೯೪೭', '1924 to 1947'],
                text: ['ಬ್ರಿಟಿಷ್ ಆಡಳಿತದ ವಿರುದ್ಧ ಮತ್ತು ಸಂಸ್ಥಾನದಲ್ಲಿ ಜನರ ಸರ್ಕಾರಕ್ಕಾಗಿ, ಎರಡೂ ಹೋರಾಟಗಳು ಇಲ್ಲಿ ಒಟ್ಟಿಗೆ ನಡೆದವು.', 'Two struggles ran together here: against British rule, and for an elected government in the princely state.'],
                events: [
                    [['೧೯೨೪', '1924'], ['ಬೆಳಗಾವಿ ಕಾಂಗ್ರೆಸ್ ಅಧಿವೇಶನ. ಮಹಾತ್ಮ ಗಾಂಧಿ ಅಧ್ಯಕ್ಷತೆ ವಹಿಸಿದ ಏಕೈಕ ಅಧಿವೇಶನ ಇದು.', 'The Belagavi session of the Congress, the only one Mahatma Gandhi presided over.']],
                    [['ಏಪ್ರಿಲ್ ೧೯೩೮', 'April 1938'], ['ಮಂಡ್ಯ ಜಿಲ್ಲೆಯ ಶಿವಪುರದಲ್ಲಿ ಧ್ವಜ ಸತ್ಯಾಗ್ರಹ. ಅದೇ ತಿಂಗಳು ವಿದುರಾಶ್ವತ್ಥದಲ್ಲಿ ಪೊಲೀಸ್ ಗುಂಡಿಗೆ ಹಲವರು ಬಲಿ; ರಾಜ್ಯ ಪುರಾತತ್ವ ಇಲಾಖೆಯ ಪ್ರಕಾರ ೩೨ ಜನ.', 'The flag satyagraha at Shivapura in Mandya district. The same month police fired on a crowd at Vidurashwatha; the state archaeology department counts 32 dead.']],
                    [['೧೯೪೭', '1947'], ['ಸ್ವಾತಂತ್ರ್ಯದ ನಂತರ ‘ಮೈಸೂರು ಚಲೋ’ ಚಳವಳಿ. ಅಕ್ಟೋಬರ್‌ನಲ್ಲಿ ಕೆ.ಸಿ. ರೆಡ್ಡಿ ಮೈಸೂರಿನ ಮೊದಲ ಮುಖ್ಯಮಂತ್ರಿಯಾದರು.', 'The Mysore Chalo movement followed independence. In October K. C. Reddy became the first chief minister of Mysore.']],
                ],
                districts: ['belagavi', 'mandya', 'chikkaballapura'],
            },
            {
                id: 'unification', name: ['ಕರ್ನಾಟಕ ಏಕೀಕರಣ', 'Unification of Karnataka'], period: ['೧೮೯೦ - ೧೯೫೬', '1890 to 1956'], photo: 'd-bengaluru-urban',
                text: ['ಕನ್ನಡಿಗರು ಮೈಸೂರು, ಮುಂಬೈ, ಹೈದರಾಬಾದ್, ಮದ್ರಾಸ್ ಮತ್ತು ಕೊಡಗಿನಲ್ಲಿ ಹಂಚಿಹೋಗಿದ್ದರು. ಅವರನ್ನು ಒಂದೇ ರಾಜ್ಯಕ್ಕೆ ತರುವ ಚಳವಳಿಯ ಮುಂದಾಳು ಆಲೂರು ವೆಂಕಟರಾಯರು.', 'Kannada speakers were divided between Mysore, Bombay, Hyderabad, Madras and Coorg. Aluru Venkata Rao led the movement to bring them into one state.'],
                events: [
                    [['೧೮೯೦', '1890'], ['ಧಾರವಾಡದಲ್ಲಿ ಕರ್ನಾಟಕ ವಿದ್ಯಾವರ್ಧಕ ಸಂಘ ಸ್ಥಾಪನೆ.', 'The Karnataka Vidyavardhaka Sangha was founded in Dharwad.']],
                    [['೧೯೧೫', '1915'], ['ಬೆಂಗಳೂರಿನಲ್ಲಿ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಪರಿಷತ್ತು ಸ್ಥಾಪನೆ.', 'The Kannada Sahitya Parishat was founded in Bengaluru.']],
                    [['೧ ನವೆಂಬರ್ ೧೯೫೬', '1 November 1956'], ['ಕನ್ನಡ ಪ್ರದೇಶಗಳು ಸೇರಿ ವಿಶಾಲ ಮೈಸೂರು ರಾಜ್ಯವಾಯಿತು. ಈ ದಿನವೇ ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ.', 'The Kannada regions joined to form the enlarged Mysore State. The day is celebrated as Kannada Rajyotsava.']],
                ],
                districts: ['dharwad', 'bengaluru-urban', 'kodagu'],
            },
            {
                id: 'karnataka', name: ['‘ಕರ್ನಾಟಕ’ ಎಂಬ ಹೆಸರು', 'The name Karnataka'], period: ['೧೯೭೩ರಿಂದ ಇಂದು', '1973 to today'],
                text: ['ರಾಜ್ಯಕ್ಕೆ ಎಲ್ಲ ಕನ್ನಡಿಗರನ್ನೂ ಒಳಗೊಳ್ಳುವ ಹೆಸರು ಸಿಕ್ಕಿತು. ಇಂದು ೩೧ ಜಿಲ್ಲೆಗಳಿವೆ.', 'The state received a name that belongs to all Kannada speakers. It has 31 districts today.'],
                events: [
                    [['೧ ನವೆಂಬರ್ ೧೯೭೩', '1 November 1973'], ['ಮುಖ್ಯಮಂತ್ರಿ ದೇವರಾಜ ಅರಸು ಅವರ ಕಾಲದಲ್ಲಿ ಮೈಸೂರು ರಾಜ್ಯ ‘ಕರ್ನಾಟಕ’ವಾಯಿತು.', 'Mysore State became Karnataka, with Devaraj Urs as chief minister.']],
                    [['೨೦೦೮', '2008'], ['ಕನ್ನಡಕ್ಕೆ ಶಾಸ್ತ್ರೀಯ ಭಾಷೆಯ ಸ್ಥಾನಮಾನ.', 'Kannada was recognised as a classical language.']],
                ],
                districts: [],
            },
        ],
    },
];

export const HISTORY = ERAS.flatMap((e) => e.entries);

/** "345 - 540" for kingdoms, or the period as written. */
export const periodOf = (e) => e.period || (e.approx ? [`ಸು. ${e.span[0]} - ${e.span[1]}`, `c. ${e.span[0]} to ${e.span[1]}`] : [`${e.span[0]} - ${e.span[1]}`, `${e.span[0]} to ${e.span[1]}`]);

export const SOURCES = [
    ['UNESCO: Pattadakal', 'https://whc.unesco.org/en/list/239'],
    ['Deccan Herald: Kanaganahalli', 'https://www.deccanherald.com/india/karnataka/meet-raya-asoko-of-kanaganahalli-797631.html'],
    ['Deccan Herald: Vidurashwatha', 'https://www.deccanherald.com/india/karnataka/vidurashwatha-the-forgotten-jallianwala-bagh-of-karnataka-1135487.html'],
    ['Wikipedia: Unification of Karnataka', 'https://en.wikipedia.org/wiki/Unification_of_Karnataka'],
    ['Wikipedia: Kingdom of Mysore', 'https://en.wikipedia.org/wiki/Kingdom_of_Mysore'],
];
