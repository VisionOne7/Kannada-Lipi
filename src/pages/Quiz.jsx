import React, { useState, useMemo } from 'react';
import { HelpCircle, ArrowRight, CheckCircle, XCircle, RotateCcw, Trophy, Share2 } from 'lucide-react';
import data from '../data/karnataka.json';
import { digits } from '../lib/digits';
import { useLang } from '../lib/i18n';
import PageHeader from '../components/PageHeader';
import './Quiz.css';

const QUIZ = data.quiz;

// Shuffle a copy (Fisher–Yates) so question order varies each attempt.
const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

// A short Kannada verdict based on the final score ratio.
const verdict = (score, total) => {
    const pct = score / total;
    if (pct === 1) return 'ಪರಿಪೂರ್ಣ! ನೀವು ಕರ್ನಾಟಕ ತಜ್ಞರು!';
    if (pct >= 0.7) return 'ಅದ್ಭುತ! ನಿಮಗೆ ಕರ್ನಾಟಕದ ಬಗ್ಗೆ ಚೆನ್ನಾಗಿ ಗೊತ್ತಿದೆ.';
    if (pct >= 0.4) return 'ಚೆನ್ನಾಗಿದೆ! ಇನ್ನಷ್ಟು ಕಲಿಯಿರಿ.';
    return 'ಪರವಾಗಿಲ್ಲ! ಕರ್ನಾಟಕ ಪುಟ ಓದಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.';
};

const Quiz = () => {
    const { t, lang } = useLang();
    const n = (v) => digits(v, lang);
    const [questions, setQuestions] = useState(() => shuffle(QUIZ));
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [picked, setPicked] = useState(null);
    const [finished, setFinished] = useState(false);

    const q = questions[current];
    const progress = useMemo(() => ((current) / questions.length) * 100, [current, questions.length]);

    const choose = (idx) => {
        if (picked !== null) return;
        setPicked(idx);
        if (idx === q.a) setScore((s) => s + 1);
    };

    const next = () => {
        if (current + 1 >= questions.length) {
            setFinished(true);
        } else {
            setCurrent((c) => c + 1);
            setPicked(null);
        }
    };

    const restart = () => {
        setQuestions(shuffle(QUIZ));
        setCurrent(0);
        setScore(0);
        setPicked(null);
        setFinished(false);
    };

    const shareResult = async () => {
        const text = `ನಾನು ಕನ್ನಡ ಲಿಪಿ ಕರ್ನಾಟಕ ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ ${score}/${questions.length} ಅಂಕ ಗಳಿಸಿದೆ!`;
        const url = window.location.origin + '/quiz';
        if (navigator.share) {
            try { await navigator.share({ title: 'ಕರ್ನಾಟಕ ರಸಪ್ರಶ್ನೆ', text, url }); return; } catch { /* cancelled */ }
        }
        try { await navigator.clipboard.writeText(`${text} ${url}`); alert('ಫಲಿತಾಂಶ ನಕಲಿಸಲಾಗಿದೆ!'); } catch { /* ignore */ }
    };

    return (
        <div className="quiz-page animate-in">
            <PageHeader icon={HelpCircle} title={t('ಕರ್ನಾಟಕ ರಸಪ್ರಶ್ನೆ', 'Karnataka quiz')} subtitle={t('೧೫ ಪ್ರಶ್ನೆಗಳು, ಪ್ರತಿ ಬಾರಿ ಹೊಸ ಕ್ರಮ', '15 questions in Kannada, in a new order each time')} />

            <div className="quiz-content">
                <div className="quiz-box panel">
                    {finished ? (
                        <div className="quiz-result">
                            <Trophy size={56} className="quiz-result-icon" />
                            <h2 className="quiz-result-score">{n(score)} / {n(questions.length)}</h2>
                            <p className="quiz-verdict">{verdict(score, questions.length)}</p>
                            <div className="quiz-result-actions">
                                <button className="btn btn-primary" onClick={restart}>
                                    <RotateCcw size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> {t('ಮತ್ತೆ ಆಡಿ', 'Play again')}
                                </button>
                                <button className="btn btn-secondary" onClick={shareResult}>
                                    <Share2 size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> {t('ಹಂಚಿಕೊಳ್ಳಿ', 'Share')}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="quiz-progress-bar">
                                <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
                            </div>
                            <div className="quiz-meta">
                                <span>{t('ಪ್ರಶ್ನೆ', 'Question')} {n(current + 1)} / {n(questions.length)}</span>
                                <span>{t('ಅಂಕ', 'Score')}: {n(score)}</span>
                            </div>

                            <h2 className="quiz-question">{q.q}</h2>

                            <div className="quiz-options">
                                {q.o.map((opt, i) => {
                                    let cls = 'quiz-option';
                                    if (picked !== null) {
                                        if (i === q.a) cls += ' correct';
                                        else if (i === picked) cls += ' wrong';
                                    }
                                    return (
                                        <button key={i} className={cls} onClick={() => choose(i)} disabled={picked !== null}>
                                            <span className="quiz-letter" aria-hidden="true">{'ಅಆಇಈ'[i]}</span>
                                            <span className="quiz-text">{opt}</span>
                                            {picked !== null && i === q.a && <CheckCircle size={18} />}
                                            {picked !== null && i === picked && i !== q.a && <XCircle size={18} />}
                                        </button>
                                    );
                                })}
                            </div>

                            {picked !== null && (
                                <button className="btn btn-primary quiz-next" onClick={next}>
                                    {current + 1 >= questions.length ? t('ಫಲಿತಾಂಶ ನೋಡಿ', 'See result') : t('ಮುಂದಿನ ಪ್ರಶ್ನೆ', 'Next question')} <ArrowRight size={16} aria-hidden="true" />
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Quiz;
