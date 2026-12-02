import type { CourseCode, LocationPageContent } from './types';
import { validateLocationPage } from './validate';
import ciaUae from './pages/cia-uae';

/**
 * Every published location page. Add a page by creating its file in ./pages
 * and listing it here; the route, /locations/sitemap.xml and the /locations
 * hub pick it up.
 */
export const locationPages: LocationPageContent[] = [
    ciaUae,
];

export const getLocationPage = (slug: string) => locationPages.find(p => p.slug === slug);

export const COURSE_NAMES: Record<CourseCode, { short: string; full: string; coursePath: string }> = {
    cia: { short: 'CIA', full: 'Certified Internal Auditor (CIA)', coursePath: '/courses/cia' },
    cisa: { short: 'CISA', full: 'Certified Information Systems Auditor (CISA)', coursePath: '/courses/cisa' },
    iap: { short: 'IAP', full: 'Internal Audit Practitioner (IAP)', coursePath: '/courses/iap' },
};

/** Throws, failing the build, if any page breaks the marketing brief's rules or slugs collide. */
export function assertLocationPagesValid() {
    const problems: string[] = [];
    const seen = new Set<string>();
    for (const page of locationPages) {
        if (seen.has(page.slug)) problems.push(`${page.slug}: duplicate slug`);
        seen.add(page.slug);
        for (const err of validateLocationPage(page)) problems.push(`${page.slug}: ${err}`);
    }
    if (problems.length) {
        throw new Error(`Location page content does not meet the brief:\n  ${problems.join('\n  ')}`);
    }
}
