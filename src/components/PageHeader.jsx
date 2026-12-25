import React from 'react';

/**
 * Standard page header: icon badge, title and an optional subtitle.
 * Centred over narrow pages; `wide` lines it up with the left edge of a wide
 * page (the page's own maximum width in pixels).
 */
const PageHeader = ({ icon: Icon, title, subtitle, className = '', wide, children }) => (
    <header className={`page-header ${wide ? 'page-header-wide' : ''} ${className}`.trim()}>
        <div style={wide ? { maxWidth: wide } : undefined}>
            <h1 className="page-header-title">
                {Icon && <span className="page-header-icon"><Icon size={wide ? 22 : 26} aria-hidden="true" /></span>}
                {title}
            </h1>
            {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
            {children}
        </div>
    </header>
);

export default PageHeader;
