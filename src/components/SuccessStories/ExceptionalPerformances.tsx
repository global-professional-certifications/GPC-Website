import React from 'react';
import { Link } from '../routing';
import { urlFor } from '../../lib/sanity/imageBuilder';
import { PersonIcon } from './GlobalCandidates';
import type { CmsData, CmsList } from '../../types/cms';

/**
 * "Some exceptional performances by our candidates" section on /success.
 *
 * Cards come from the `exceptionalPerformer` Sanity type (EXCEPTIONAL_QUERY,
 * sorted by Display Order). Heading and button come from Success Page
 * Settings. Renders nothing when there are no entries.
 *
 * Every card has the same fixed rhythm (result panel, then profile with
 * clamped text) so cards line up row by row whatever the content length.
 */

const DEFAULT_TITLE = 'CIA';
const DEFAULT_HIGHLIGHT = 'Exceptionals';
const DEFAULT_BUTTON_TEXT = 'Start your CIA journey';
const DEFAULT_BUTTON_LINK = '/courses/cia';

/** ['1','2','3'] → "All Parts"; ['1','3'] → "Parts 1 & 3"; ['2'] → "Part 2". */
const partsLabel = (parts: unknown): string => {
    const list = Array.isArray(parts) ? parts.map(String) : [];
    const sorted = [...new Set(list)].sort();
    if (sorted.length === 0 || ['1', '2', '3'].every(n => sorted.includes(n))) return 'All Parts';
    return `${sorted.length > 1 ? 'Parts' : 'Part'} ${sorted.join(' & ')}`;
};

const CtaButton = ({ to, text, className = '' }: { to: string; text: string; className?: string }) => (
    <Link
        to={to}
        // Same style as the Video Vault "View all videos" link (StorySections.tsx).
        className={`text-brand-blue font-semibold text-[14px] md:text-[15px] items-center gap-2 hover:text-blue-500 transition-all w-fit group border-[0.5px] border-brand-blue/30 rounded-full px-5 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_12px_rgba(37,99,235,0.12)] hover:border-brand-blue/50 hover:-translate-y-[1px] ${className}`}
    >
        {text} <span className="group-hover:translate-x-1 transition-transform text-lg leading-none">→</span>
    </Link>
);

const ExceptionalPerformances = ({ performers = [], settings = null }: { performers?: CmsList; settings?: CmsData }) => {
    if (!performers || performers.length === 0) return null;

    // Button shows unless the editor switches it off (unset counts as on).
    const showButton = settings?.exceptionalShowButton !== false;
    const buttonText = settings?.exceptionalButtonText || DEFAULT_BUTTON_TEXT;
    const buttonLink = settings?.exceptionalButtonLink || DEFAULT_BUTTON_LINK;

    // Quotes are optional: reserve the same space on every card only when at
    // least one card has one, so cards never end up with uneven gaps.
    const hasQuotes = performers.some(p => p.quote);

    return (
        <section id="exceptional-performances" className="w-full py-16 md:py-24 px-4 md:px-8 bg-gray-50 scroll-mt-24">
            <div className="max-w-[1280px] mx-auto">
                {/* Header: heading on the left, button on the right from md up */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div className="max-w-3xl">
                        <h2 className="text-gray-900 text-2xl md:text-4xl font-bold leading-tight">
                            {settings?.exceptionalTitle || DEFAULT_TITLE}{' '}
                            <span className="text-brand-blue font-normal italic">{settings?.exceptionalHighlight || DEFAULT_HIGHLIGHT}</span>
                        </h2>
                    </div>
                    {showButton && <CtaButton to={buttonLink} text={buttonText} className="hidden md:flex shrink-0" />}
                </div>

                <div className="mt-10 md:mt-14 grid gap-4 md:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {performers.map(p => {
                        const months = p.monthsToClear;
                        const org = [p.company, p.country].filter(Boolean).join(' · ');

                        return (
                            <article
                                key={p._id}
                                className="flex flex-col rounded-2xl bg-white p-2 ring-1 ring-gray-200/80 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
                            >
                                {/* Result panel */}
                                {/* Two aligned rows: title + number share a baseline, then both labels share one line */}
                                <div className="rounded-xl bg-gradient-to-br from-[#F4EFFE] to-[#FAF8FF] px-5 py-5">
                                    <div className="flex items-baseline justify-between gap-3">
                                        <p className="text-gray-900 text-lg xl:text-xl font-bold leading-none whitespace-nowrap">
                                            {p.certification} {partsLabel(p.partsCleared)}
                                        </p>
                                        <p className="text-[#5B21B6] text-4xl xl:text-[44px] font-bold leading-none tabular-nums">{months}</p>
                                    </div>
                                    <div className="mt-2.5 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                                        <span className="text-gray-500">Cleared in</span>
                                        <span className="text-[#5B21B6]/70">{months === 1 ? 'Month' : 'Months'}</span>
                                    </div>
                                </div>

                                {hasQuotes && (
                                    <p className="px-4 pt-5 text-gray-600 text-sm italic leading-relaxed font-poppins line-clamp-3 min-h-[4.5rem]">
                                        {p.quote ? `“${p.quote}”` : ''}
                                    </p>
                                )}

                                {/* Profile */}
                                <div className="flex items-center gap-4 px-4 pt-5 pb-4 mt-auto">
                                    <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden bg-[#F1EBFE] ring-2 ring-white shadow-[0_0_0_1px_#E4DAFB] flex items-center justify-center text-[#5B21B6]">
                                        {p.photo ? (
                                            <img src={urlFor(p.photo).width(160).height(160).fit('crop').url()} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                                        ) : (
                                            <PersonIcon className="w-6 h-6" />
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-gray-900 text-base font-semibold leading-snug">{p.name}</h3>
                                        {p.designation && <p className="text-gray-500 text-[13px] leading-snug mt-0.5 line-clamp-2">{p.designation}</p>}
                                        {org && <p className="text-[#5B21B6] text-[13px] font-semibold leading-snug mt-1 truncate">{org}</p>}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Phones: button below the cards */}
                {showButton && (
                    <div className="mt-10 flex justify-center md:hidden">
                        <CtaButton to={buttonLink} text={buttonText} className="flex" />
                    </div>
                )}
            </div>
        </section>
    );
};

export default ExceptionalPerformances;
