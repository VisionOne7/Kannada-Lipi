import React from 'react';
import { PHOTOS, photoSrc } from '../data/photos';
import { useLang } from '../lib/i18n';
import './Photo.css';

const Credit = ({ photo }) => {
    const { t } = useLang();
    return (
        <>
            {t('ಚಿತ್ರ', 'Photo')}: <a href={photo.page} target="_blank" rel="noopener noreferrer">{photo.by}</a>,{' '}
            {photo.licenseUrl
                ? <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>
                : photo.license}
        </>
    );
};

/** A photo; with `credit`, its author and licence are shown underneath. */
export const Photo = ({ id, credit = false, eager = false, className = '' }) => {
    const { t } = useLang();
    const photo = PHOTOS[id];
    if (!photo) return null;
    const img = (
        <img
            src={photoSrc(id)}
            alt={t(photo.kn, photo.en)}
            width={photo.w}
            height={photo.h}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className={credit ? undefined : className}
        />
    );
    if (!credit) return img;
    return (
        <figure className={`ph-figure ${className}`.trim()}>
            {img}
            <figcaption><span>{t(photo.kn, photo.en)}</span> <small><Credit photo={photo} /></small></figcaption>
        </figure>
    );
};

/** Credits for photos shown without one of their own. Required by their licences. */
export const PhotoCredits = ({ ids }) => {
    const { t } = useLang();
    const list = [...new Set(ids)].filter((id) => PHOTOS[id]);
    if (!list.length) return null;
    return (
        <details className="ph-credits">
            <summary>{t('ಚಿತ್ರಗಳ ಕೃಪೆ ಮತ್ತು ಪರವಾನಗಿ', 'Photo credits and licences')}</summary>
            <ul>
                {list.map((id) => <li key={id}><b>{t(PHOTOS[id].kn, PHOTOS[id].en)}</b> · <Credit photo={PHOTOS[id]} /></li>)}
            </ul>
            <p>{t('ಚಿತ್ರಗಳ ಗಾತ್ರ ಬದಲಿಸಲಾಗಿದೆ ಮತ್ತು ಕೆಲವನ್ನು ಕತ್ತರಿಸಲಾಗಿದೆ. ಮೂಲ: ವಿಕಿಮೀಡಿಯ ಕಾಮನ್ಸ್.', 'Photos were resized and some were cropped. Source: Wikimedia Commons.')}</p>
        </details>
    );
};

export default Photo;
