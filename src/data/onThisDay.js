/**
 * Dated events in Karnataka's history, for "This day in Karnataka".
 * Only events with a confirmed day and month belong here.
 * Fields: month, day, year, Kannada text, English text, photo id (optional).
 */
export const DAYS = [
    [1, 23, 1565, 'ತಾಳಿಕೋಟೆ ಯುದ್ಧ; ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ಪತನದ ಆರಂಭ', 'Battle of Talikota, which began the fall of the Vijayanagara empire', 'w-hampi'],
    [1, 31, 1896, 'ವರಕವಿ ದ.ರಾ. ಬೇಂದ್ರೆ ಜನನ', 'Poet D. R. Bendre was born'],
    [2, 21, 1829, 'ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ ನಿಧನ', 'Kittur Rani Chennamma died', 'p-chennamma'],
    [4, 12, 2006, 'ವರನಟ ಡಾ. ರಾಜ್‌ಕುಮಾರ್ ನಿಧನ', 'Actor Dr Rajkumar died', 'p-rajkumar'],
    [4, 24, 1929, 'ವರನಟ ಡಾ. ರಾಜ್‌ಕುಮಾರ್ ಜನನ', 'Actor Dr Rajkumar was born', 'p-rajkumar'],
    [5, 4, 1799, 'ಶ್ರೀರಂಗಪಟ್ಟಣದ ಯುದ್ಧದಲ್ಲಿ ಟಿಪ್ಪು ಸುಲ್ತಾನ್ ಮರಣ', 'Tipu Sultan was killed in the battle of Srirangapatna', 'p-tipu'],
    [5, 19, 1938, 'ನಾಟಕಕಾರ ಗಿರೀಶ್ ಕಾರ್ನಾಡ್ ಜನನ', 'Playwright Girish Karnad was born', 'p-karnad'],
    [5, 27, 1909, 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಭಾರತೀಯ ವಿಜ್ಞಾನ ಸಂಸ್ಥೆ ಸ್ಥಾಪನೆ', 'The Indian Institute of Science was founded in Bengaluru'],
    [6, 6, 1891, 'ಕಥೆಗಾರ ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ್ ಜನನ', 'Writer Masti Venkatesha Iyengar was born'],
    [6, 10, 1955, 'ಬ್ಯಾಡ್ಮಿಂಟನ್ ತಾರೆ ಪ್ರಕಾಶ್ ಪಡುಕೋಣೆ ಜನನ', 'Badminton champion Prakash Padukone was born', 'p-padukone'],
    [6, 30, 1934, 'ವಿಜ್ಞಾನಿ ಸಿ.ಎನ್.ಆರ್. ರಾವ್ ಜನನ', 'Scientist C. N. R. Rao was born', 'p-cnr-rao'],
    [7, 27, 1916, 'ಮೈಸೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ ಸ್ಥಾಪನೆ', 'The University of Mysore was founded', 'd-mysuru'],
    [8, 19, 1950, 'ಲೇಖಕಿ ಸುಧಾ ಮೂರ್ತಿ ಜನನ', 'Author Sudha Murty was born', 'p-sudha-murty'],
    [8, 20, 1915, 'ಮುಖ್ಯಮಂತ್ರಿ ದೇವರಾಜ ಅರಸು ಜನನ', 'Chief Minister Devaraj Urs was born'],
    [9, 15, 1861, 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ ಜನನ; ಈ ದಿನ ಎಂಜಿನಿಯರ್‌ಗಳ ದಿನ', "Sir M. Visvesvaraya was born; the day is now Engineers' Day", 'p-visvesvaraya'],
    [9, 18, 2023, 'ಹೊಯ್ಸಳ ದೇವಾಲಯಗಳು ಯುನೆಸ್ಕೋ ವಿಶ್ವ ಪರಂಪರೆ ಪಟ್ಟಿಗೆ ಸೇರ್ಪಡೆ', 'The Hoysala temples became a UNESCO World Heritage Site', 'w-belur'],
    [10, 10, 1902, 'ಸಾಹಿತಿ ಶಿವರಾಮ ಕಾರಂತ ಜನನ', 'Writer Shivarama Karanth was born', 'p-karanth'],
    [10, 17, 1970, 'ಕ್ರಿಕೆಟಿಗ ಅನಿಲ್ ಕುಂಬ್ಳೆ ಜನನ', 'Cricketer Anil Kumble was born', 'p-kumble'],
    [10, 20, 2011, 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಮ್ಮ ಮೆಟ್ರೋ ಆರಂಭ', 'Namma Metro opened in Bengaluru'],
    [10, 23, 1778, 'ಕಿತ್ತೂರು ರಾಣಿ ಚೆನ್ನಮ್ಮ ಜನನ', 'Kittur Rani Chennamma was born', 'p-chennamma'],
    [11, 1, 1956, 'ಕನ್ನಡ ಮಾತನಾಡುವ ಪ್ರದೇಶಗಳು ಒಂದಾದ ದಿನ; ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ', 'Kannada-speaking regions were united; celebrated as Kannada Rajyotsava', 'd-bengaluru-urban'],
    [11, 11, 1994, 'ರಾಷ್ಟ್ರಕವಿ ಕುವೆಂಪು ನಿಧನ', 'Poet Kuvempu died', 'p-kuvempu'],
    [12, 9, 1997, 'ಸಾಹಿತಿ ಶಿವರಾಮ ಕಾರಂತ ನಿಧನ', 'Writer Shivarama Karanth died', 'p-karanth'],
    [12, 29, 1904, 'ರಾಷ್ಟ್ರಕವಿ ಕುವೆಂಪು ಜನನ', 'Poet Kuvempu was born', 'p-kuvempu'],
].map(([month, day, year, kn, en, photo]) => ({ month, day, year, kn, en, photo }));

/** Today's event if there is one, otherwise the next one in the year. */
export const eventFor = (date = new Date()) => {
    const key = (m, d) => m * 100 + d;
    const now = key(date.getMonth() + 1, date.getDate());
    const event = DAYS.find((e) => key(e.month, e.day) >= now) || DAYS[0];
    return { ...event, today: key(event.month, event.day) === now };
};
