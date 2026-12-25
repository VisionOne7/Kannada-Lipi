/**
 * ಆಡುತ್ತಾ ಕಲಿ: a ladder of tap-only games for young children (classes 1-3).
 * Small steps, activity cards and self-paced play; each game teaches one
 * coding idea and ends by showing that idea as real K-Lipi code.
 * Icons are Lucide names, resolved in Play.jsx.
 */

export const PLAY_GAMES = {
    maze: {
        icon: 'Turtle', color: '#2f9e44',
        kn: 'ಆಮೆಗೆ ಮಾವು', en: 'Feed the turtle',
        howKn: 'ಬಾಣದ ಕಾರ್ಡ್‌ಗಳನ್ನು ಸಾಲಾಗಿ ಇಡಿ. ಆಮೆಯನ್ನು ಮಾವಿನ ಹಣ್ಣಿನ ಬಳಿ ಕರೆದೊಯ್ಯಿರಿ.', howEn: 'Put the arrow cards in order. Take the turtle to the mango.',
        ideaKn: 'ಆಜ್ಞೆಗಳನ್ನು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಕೊಡುವುದೇ ಕೋಡಿಂಗ್!', ideaEn: 'Giving instructions in the right order is coding!',
    },
    pattern: {
        icon: 'Shapes', color: '#7c3aed',
        kn: 'ಮುಂದೇನು?', en: 'What comes next?',
        howKn: 'ಸಾಲನ್ನು ನೋಡಿ. ಮುಂದೆ ಯಾವ ಆಕಾರ ಬರುತ್ತದೆ? ಅದನ್ನು ಒತ್ತಿ.', howEn: 'Look at the row. Which shape comes next? Tap it.',
        ideaKn: 'ಮತ್ತೆ ಮತ್ತೆ ಬರುವುದನ್ನು ಕಂಪ್ಯೂಟರ್‌ಗೆ "ಪುನರಾವರ್ತನೆ" ಎಂದು ಹೇಳುತ್ತೇವೆ.', ideaEn: 'When something repeats, we tell the computer to loop.',
    },
    sort: {
        icon: 'ShoppingBasket', color: '#d9480f',
        kn: 'ಬುಟ್ಟಿಗೆ ಹಾಕು', en: 'Sort into baskets',
        howKn: 'ಇದು ಯಾವ ಬುಟ್ಟಿಗೆ ಸೇರುತ್ತದೆ? ಸರಿಯಾದ ಬುಟ್ಟಿಯನ್ನು ಒತ್ತಿ.', howEn: 'Which basket does it belong in? Tap the right one.',
        ideaKn: 'ಕಂಪ್ಯೂಟರ್ ಕೂಡ ಹೀಗೆ ನಿರ್ಧರಿಸುತ್ತದೆ: "ಆದರೆ" ಮತ್ತು "ಇಲ್ಲವಾದರೆ".', ideaEn: 'Computers decide the same way: if, and else.',
    },
    memory: {
        icon: 'Copy', color: '#1971c2',
        kn: 'ಜೋಡಿ ಹುಡುಕು', en: 'Find the pairs',
        howKn: 'ಎರಡು ಕಾರ್ಡ್ ತೆರೆಯಿರಿ. ಒಂದೇ ಅರ್ಥದ ಜೋಡಿಗಳನ್ನು ಹುಡುಕಿ.', howEn: 'Open two cards. Find the ones that mean the same.',
        ideaKn: 'ಎರಡು ಒಂದೇ ಆಗಿವೆಯೇ ಎಂದು ನೋಡಲು ಕೋಡ್‌ನಲ್ಲಿ == ಬಳಸುತ್ತೇವೆ.', ideaEn: 'In code we use == to check if two things are the same.',
    },
    order: {
        icon: 'ArrowDownNarrowWide', color: '#c2255c',
        kn: 'ಸಾಲಾಗಿ ನಿಲ್ಲಿಸು', en: 'Line them up',
        howKn: 'ಚಿಕ್ಕ ಸಂಖ್ಯೆಯಿಂದ ದೊಡ್ಡ ಸಂಖ್ಯೆಯವರೆಗೆ ಒಂದೊಂದಾಗಿ ಒತ್ತಿ.', howEn: 'Tap the numbers from smallest to biggest.',
        ideaKn: 'ಕಂಪ್ಯೂಟರ್ "ಏರಿಕೆ" ಬಳಸಿ ಸಂಖ್ಯೆಗಳನ್ನು ಸಾಲಾಗಿ ನಿಲ್ಲಿಸುತ್ತದೆ.', ideaEn: 'Computers sort numbers into order too.',
    },
};

// The ladder: every idea returns three times, a little harder each time.
const ORDER = ['maze', 'pattern', 'sort', 'memory', 'order'];
export const PLAY_STEPS = [1, 2, 3].flatMap((level) => ORDER.map((game) => ({ id: `${game}-${level}`, game, level })));

// S = turtle, G = mango, # = tree, . = grass
export const MAZES = {
    1: ['....', '....', 'S..G', '....'],
    2: ['...G', '.##.', '.#..', 'S...'],
    3: ['S.#..', '..#..', '#....', '..##.', '.#..G'],
};

// Repeating units; the child picks the next shape
export const PATTERNS = {
    1: [['circle', 'square'], ['triangle', 'circle'], ['square', 'star']],
    2: [['circle', 'square', 'triangle'], ['star', 'star', 'circle'], ['triangle', 'square', 'star']],
    3: [['circle', 'circle', 'square', 'square'], ['star', 'triangle', 'triangle'], ['square', 'circle', 'star', 'circle']],
};

export const SORTS = {
    1: {
        a: { kn: 'ಪ್ರಾಣಿ', en: 'Animals', items: [{ icon: 'Cat' }, { icon: 'Dog' }, { icon: 'Fish' }, { icon: 'Rabbit' }] },
        b: { kn: 'ಗಿಡ-ಮರ', en: 'Plants', items: [{ icon: 'Flower2' }, { icon: 'TreePine' }, { icon: 'Leaf' }, { icon: 'Sprout' }] },
        code: 'ಇದು = "ಪ್ರಾಣಿ"\nಆದರೆ ಇದು == "ಪ್ರಾಣಿ": ಮುದ್ರಿಸು("ಮೊದಲ ಬುಟ್ಟಿ") ಇಲ್ಲವಾದರೆ ಮುದ್ರಿಸು("ಎರಡನೇ ಬುಟ್ಟಿ")',
    },
    2: {
        a: { kn: '೫ ಕ್ಕಿಂತ ದೊಡ್ಡದು', en: 'Bigger than 5', items: [{ text: '೬' }, { text: '೭' }, { text: '೮' }, { text: '೯' }] },
        b: { kn: '೫ ಅಥವಾ ಚಿಕ್ಕದು', en: '5 or smaller', items: [{ text: '೨' }, { text: '೩' }, { text: '೪' }, { text: '೫' }] },
        code: 'ಅಂಕಿ = ೭\nಆದರೆ ಅಂಕಿ > ೫: ಮುದ್ರಿಸು("ದೊಡ್ಡದು") ಇಲ್ಲವಾದರೆ ಮುದ್ರಿಸು("ಚಿಕ್ಕದು")',
    },
    3: {
        a: { kn: 'ಸ್ವರ', en: 'Vowels', items: [{ text: 'ಅ' }, { text: 'ಇ' }, { text: 'ಉ' }, { text: 'ಎ' }, { text: 'ಒ' }] },
        b: { kn: 'ವ್ಯಂಜನ', en: 'Consonants', items: [{ text: 'ಕ' }, { text: 'ಮ' }, { text: 'ರ' }, { text: 'ನ' }, { text: 'ಸ' }] },
        code: 'ಅಕ್ಷರ = "ಅ"\nಆದರೆ ಅಕ್ಷರ == "ಅ": ಮುದ್ರಿಸು("ಸ್ವರ") ಇಲ್ಲವಾದರೆ ಮುದ್ರಿಸು("ಬೇರೆ ಅಕ್ಷರ")',
    },
};

// Each pair: two faces of the same thing
export const MEMORY = {
    1: [
        [{ icon: 'Fish' }, { text: 'ಮೀನು' }],
        [{ icon: 'House' }, { text: 'ಮನೆ' }],
        [{ icon: 'Sun' }, { text: 'ಸೂರ್ಯ' }],
    ],
    2: [
        [{ icon: 'Turtle' }, { text: 'ಆಮೆ' }],
        [{ icon: 'Leaf' }, { text: 'ಎಲೆ' }],
        [{ icon: 'Bird' }, { text: 'ಹಕ್ಕಿ' }],
        [{ icon: 'Moon' }, { text: 'ಚಂದ್ರ' }],
    ],
    3: [2, 3, 4, 5, 6, 7].map((n) => [{ dots: n }, { text: '೦೧೨೩೪೫೬೭೮೯'[n] }]),
};

// How many numbers, how large, and how many rounds
export const ORDERS = {
    1: { count: 3, max: 9, rounds: 3 },
    2: { count: 4, max: 20, rounds: 3 },
    3: { count: 5, max: 99, rounds: 3 },
};
