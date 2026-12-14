import type { CourseCode } from './types';

/**
 * Lightweight link list of the location pages, for site-wide navigation
 * (the footer). The footer renders inside a client component, so importing
 * ./index would ship every page's full copy to the browser; this file holds
 * only what a link needs.
 *
 * Keep it in step with ./index.ts: assertLocationPagesValid() fails the build
 * if a page is missing here or a link here points at no page.
 */

export interface LocationLink {
    course: CourseCode;
    country: string;
    /** Link text, e.g. "CIA in UAE". */
    label: string;
    href: string;
}

/** One course's links; the footer shows each group as a column. */
export interface LocationLinkGroup {
    course: CourseCode;
    links: LocationLink[];
}

const COUNTRIES: { name: string; slug: string }[] = [
    { name: 'UAE', slug: 'uae' },
    { name: 'Saudi Arabia', slug: 'saudi-arabia' },
    { name: 'Qatar', slug: 'qatar' },
    { name: 'Kuwait', slug: 'kuwait' },
    { name: 'Oman', slug: 'oman' },
    { name: 'Bahrain', slug: 'bahrain' },
    { name: 'UK', slug: 'uk' },
    { name: 'Ireland', slug: 'ireland' },
    { name: 'USA', slug: 'usa' },
    { name: 'Canada', slug: 'canada' },
];

const COURSES: { code: CourseCode; short: string; slugPrefix: string }[] = [
    { code: 'cia', short: 'CIA', slugPrefix: 'certified-internal-auditor-cia' },
    { code: 'cisa', short: 'CISA', slugPrefix: 'certified-information-systems-auditor-cisa' },
    { code: 'iap', short: 'IAP', slugPrefix: 'internal-audit-practitioner-iap' },
];

export const locationLinkGroups: LocationLinkGroup[] = COURSES.map(course => ({
    course: course.code,
    links: COUNTRIES.map(country => ({
        course: course.code,
        country: country.name,
        label: `${course.short} in ${country.name}`,
        href: `/locations/${course.slugPrefix}-${country.slug}`,
    })),
}));
