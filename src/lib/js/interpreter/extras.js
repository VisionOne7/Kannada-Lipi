/**
 * Built-in functions whose names are plain Kannada identifiers, so a program
 * may still use the same word for its own function or variable.
 */
import { lettersOf, numberInWords } from './kannadaWords.js';
import { addNotes, setRaga } from './music.js';
import { TURTLE_COMMAND_NAMES } from './turtle.js';

// Each function: (runtime, args[]) => value
export const EXTRA_FUNCTIONS = {
    'ಅಕ್ಷರಗಳು': (rt, [text]) => {
        if (text === undefined) throw new Error('ಅಕ್ಷರಗಳು ಕಾರ್ಯಕ್ಕೆ ಪಠ್ಯ ಬೇಕು. ಉದಾ: ಅಕ್ಷರಗಳು("ಕನ್ನಡ")');
        return lettersOf(rt.formatOutput(text));
    },
    'ಪದದಲ್ಲಿ': (rt, [value]) => {
        const words = value === undefined ? null : numberInWords(rt.lexer.kannadaToArabic(String(value)));
        if (words === null) throw new Error('ಪದದಲ್ಲಿ ಕಾರ್ಯಕ್ಕೆ ಒಂದು ಲಕ್ಷ ಕೋಟಿಗಿಂತ ಕಡಿಮೆ ಸಂಖ್ಯೆ ಬೇಕು. ಉದಾ: ಪದದಲ್ಲಿ(೨೫)');
        return words;
    },
    'ರಾಗ': (rt, [name]) => { setRaga(rt.music, name); return null; },
    'ಸ್ವರ_ನುಡಿಸು': (rt, [notes, seconds]) => addNotes(rt.music, notes,
        seconds === undefined ? undefined : Number(rt.lexer.kannadaToArabic(String(seconds)))),
};

export const EXTRA_FUNCTION_NAMES = Object.keys(EXTRA_FUNCTIONS);
/** Every built-in that is not a lexer keyword. */
export const PLAIN_BUILTIN_NAMES = [...TURTLE_COMMAND_NAMES, ...EXTRA_FUNCTION_NAMES];
/** Words that only act as keywords where the grammar expects them. */
export const SOFT_KEYWORDS = ['ಪ್ರತಿ', 'ಒಳಗೆ', 'ಪ್ರಯತ್ನಿಸು', 'ತಪ್ಪಾದರೆ'];
