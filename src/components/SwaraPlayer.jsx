import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Play, Square } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { getAudio } from '../lib/play';
import './SwaraPlayer.css';

/**
 * Plays the swaras a program recorded with ಸ್ವರ_ನುಡಿಸು().
 * Starts by itself after a run, and highlights each swara as it sounds.
 */
const SwaraPlayer = ({ music }) => {
    const { t } = useLang();
    const [current, setCurrent] = useState(-1);
    const stopRef = useRef(null);
    const chipsRef = useRef(null);

    const stop = useCallback(() => {
        stopRef.current?.();
        stopRef.current = null;
        setCurrent(-1);
    }, []);

    const play = useCallback(() => {
        stop();
        const audio = getAudio();
        if (!audio) return;
        // Everything goes through one gain node, so stopping is a single fade.
        const out = audio.createGain();
        out.gain.value = 0.2;
        out.connect(audio.destination);
        const starts = [];
        let at = audio.currentTime + 0.08;
        for (const note of music.notes) {
            starts.push(at);
            const end = at + note.seconds;
            if (note.freq) {
                // A soft plucked tone: the note plus a quieter octave above it.
                [[1, 1], [2, 0.25]].forEach(([times, level]) => {
                    const osc = audio.createOscillator();
                    const env = audio.createGain();
                    osc.type = 'triangle';
                    osc.frequency.value = note.freq * times;
                    env.gain.setValueAtTime(0.0001, at);
                    env.gain.exponentialRampToValueAtTime(level, at + 0.02);
                    env.gain.exponentialRampToValueAtTime(0.001, end);
                    osc.connect(env).connect(out);
                    osc.start(at);
                    osc.stop(end);
                });
            }
            at = end;
        }
        let frame = 0;
        const follow = () => {
            const now = audio.currentTime;
            if (now >= at) { stop(); return; }
            setCurrent(starts.findLastIndex((s) => s <= now));
            frame = requestAnimationFrame(follow);
        };
        frame = requestAnimationFrame(follow);
        stopRef.current = () => {
            cancelAnimationFrame(frame);
            out.gain.setTargetAtTime(0, audio.currentTime, 0.02);
            setTimeout(() => out.disconnect(), 150);
        };
    }, [music, stop]);

    useEffect(() => { play(); return stop; }, [play, stop]);

    // Keep the sounding swara in view without moving the page.
    useEffect(() => {
        const box = chipsRef.current;
        const chip = box?.children[current];
        if (chip) box.scrollTop = chip.offsetTop - box.clientHeight / 2 + chip.clientHeight / 2;
    }, [current]);

    const playing = current >= 0;
    return (
        <div className="swara">
            <div className="swara-head">
                <Music size={16} aria-hidden="true" />
                <span className="swara-raga">{music.raga}</span>
                <button type="button" className="btn btn-primary btn-sm" onClick={playing ? stop : play}>
                    {playing ? <><Square size={13} aria-hidden="true" /> {t('ನಿಲ್ಲಿಸಿ', 'Stop')}</> : <><Play size={13} aria-hidden="true" /> {t('ನುಡಿಸಿ', 'Play')}</>}
                </button>
            </div>
            <div className="swara-notes" ref={chipsRef}>
                {music.notes.map((n, i) => (
                    <span key={i} className={`swara-note${i === current ? ' on' : ''}${n.freq ? '' : ' rest'}`}>{n.label}</span>
                ))}
            </div>
        </div>
    );
};

export default SwaraPlayer;
