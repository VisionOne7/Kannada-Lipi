import React from 'react';
import { Link } from 'react-router-dom';

/** Horizontal bars, one colour, each labelled with its own value. */
const BarList = ({ items, label }) => {
    const max = Math.max(...items.map((i) => i.value));
    return (
        <ul className="ec-bars" aria-label={label}>
            {items.map((i) => (
                <li key={i.name}>
                    <span className="ec-bar-name">{i.to ? <Link to={i.to}>{i.name}</Link> : i.name}</span>
                    <span className="ec-bar-track" aria-hidden="true"><span style={{ width: `${(i.value / (i.max || max)) * 100}%` }} /></span>
                    <span className="ec-bar-value">{i.text}</span>
                </li>
            ))}
        </ul>
    );
};

export default BarList;
