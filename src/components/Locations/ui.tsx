import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import type { Source, Table } from '../../content/locations/types';

/** Splits "Why the *CIA* works" into plain and accent parts. */
export function AccentText({ text, dark = false }: { text: string; dark?: boolean }) {
    const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
    return (
        <>
            {parts.map((part, i) =>
                part.startsWith('*') && part.endsWith('*') ? (
                    <span key={i} className={`font-normal italic ${dark ? 'text-orange-300' : 'text-brand-blue'}`}>
                        {part.slice(1, -1)}
                    </span>
                ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                )
            )}
        </>
    );
}

export function SectionHeading({ text, center = false, dark = false }: { text: string; center?: boolean; dark?: boolean }) {
    return (
        <h2 className={`text-2xl md:text-4xl font-bold leading-snug ${dark ? 'text-white' : 'text-gray-900'} ${center ? 'text-center' : ''}`}>
            <AccentText text={text} dark={dark} />
        </h2>
    );
}

/** Standard section shell: alternating backgrounds, shared gutters and width. */
export function Section({ id, tone = 'white', children, className = '' }: { id?: string; tone?: 'white' | 'gray'; children: React.ReactNode; className?: string }) {
    return (
        <section id={id} className={`font-poppins px-4 md:px-8 py-14 md:py-20 scroll-mt-28 ${tone === 'gray' ? 'bg-gray-50' : 'bg-white'} ${className}`}>
            <div className="max-w-6xl mx-auto">{children}</div>
        </section>
    );
}

export const Lead = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <p className={`text-gray-600 text-sm md:text-base leading-relaxed ${className}`}>{children}</p>
);

/**
 * A real <table> from md up. On phones each row stacks into a card: the row
 * name on top, then one "column: value" line per cell (labels come from
 * data-label), so no column is hidden behind a sideways scroll.
 */
export function DataTable({ table, caption }: { table: Table; caption?: string }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm md:overflow-x-auto">
            <table className="w-full text-left text-sm md:text-[15px] md:min-w-[560px]">
                {caption && <caption className="sr-only">{caption}</caption>}
                <thead className="hidden md:table-header-group">
                    <tr className="bg-brand-blue text-white">
                        {table.columns.map((col, i) => (
                            <th key={i} scope="col" className="px-5 py-3.5 font-semibold whitespace-nowrap first:rounded-tl-2xl last:rounded-tr-2xl">
                                {col}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="block md:table-row-group">
                    {table.rows.map((row, r) => (
                        <tr key={r} className="block md:table-row border-t first:border-t-0 md:first:border-t border-gray-100 py-3 md:py-0 md:even:bg-gray-50/70">
                            {row.map((cell, c) =>
                                c === 0 ? (
                                    <th key={c} scope="row" className="block md:table-cell px-4 md:px-5 pb-1.5 md:py-3.5 font-semibold text-brand-blue md:text-gray-900 align-top">
                                        {cell}
                                    </th>
                                ) : (
                                    <td
                                        key={c}
                                        data-label={table.columns[c]}
                                        className="flex md:table-cell justify-between gap-4 px-4 md:px-5 py-1 md:py-3.5 text-right md:text-left text-gray-800 md:text-gray-700 align-top before:content-[attr(data-label)] before:shrink-0 before:max-w-[45%] before:text-left before:text-xs before:font-medium before:text-gray-500 before:pt-0.5 md:before:content-none"
                                    >
                                        {cell}
                                    </td>
                                )
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function Notes({ notes }: { notes?: string[] }) {
    if (!notes?.length) return null;
    return (
        <ul className="mt-5 space-y-2 text-xs md:text-sm text-gray-600 leading-relaxed list-disc pl-5">
            {notes.map((n, i) => <li key={i}>{n}</li>)}
        </ul>
    );
}

export function Sources({ sources }: { sources?: Source[] }) {
    if (!sources?.length) return null;
    return (
        <p className="mt-4 text-xs text-gray-500 leading-relaxed">
            Source{sources.length > 1 ? 's' : ''}:{' '}
            {sources.map((s, i) => (
                <React.Fragment key={s.url}>
                    {i > 0 && '; '}
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-blue">
                        {s.label}
                    </a>
                </React.Fragment>
            ))}
        </p>
    );
}

const CTA_STYLES = {
    primary: 'bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.03]',
    solid: 'bg-brand-blue text-white hover:bg-brand-purple hover:scale-[1.03]',
    outline: 'border border-brand-blue/30 text-brand-blue bg-white hover:border-brand-blue/60 hover:-translate-y-[1px]',
};

/** Plain anchor: CTAs point at in-page sections, other site pages or WhatsApp. */
export function CtaLink({ href, children, variant = 'solid', external = false }: { href: string; children: React.ReactNode; variant?: keyof typeof CTA_STYLES; external?: boolean }) {
    return (
        <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold transition-all duration-300 ${CTA_STYLES[variant]}`}
        >
            {children}
            <FaArrowRightLong className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </a>
    );
}
