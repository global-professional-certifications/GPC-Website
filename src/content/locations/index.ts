import type { CourseCode, LocationPageContent } from './types';
import { validateLocationPage } from './validate';
import { locationLinkGroups } from './directory';
import ciaUae from './pages/cia-uae';
import ciaSaudiArabia from './pages/cia-saudi-arabia';
import ciaQatar from './pages/cia-qatar';
import ciaKuwait from './pages/cia-kuwait';
import ciaOman from './pages/cia-oman';
import ciaBahrain from './pages/cia-bahrain';
import cisaUae from './pages/cisa-uae';
import cisaSaudiArabia from './pages/cisa-saudi-arabia';
import cisaQatar from './pages/cisa-qatar';
import cisaKuwait from './pages/cisa-kuwait';
import cisaOman from './pages/cisa-oman';
import cisaBahrain from './pages/cisa-bahrain';
import iapUae from './pages/iap-uae';
import iapSaudiArabia from './pages/iap-saudi-arabia';
import iapQatar from './pages/iap-qatar';
import iapKuwait from './pages/iap-kuwait';
import iapOman from './pages/iap-oman';
import iapBahrain from './pages/iap-bahrain';
import ciaUk from './pages/cia-uk';
import ciaIreland from './pages/cia-ireland';
import ciaUsa from './pages/cia-usa';
import ciaCanada from './pages/cia-canada';
import cisaUk from './pages/cisa-uk';
import cisaIreland from './pages/cisa-ireland';
import cisaUsa from './pages/cisa-usa';
import cisaCanada from './pages/cisa-canada';
import iapUk from './pages/iap-uk';
import iapIreland from './pages/iap-ireland';
import iapUsa from './pages/iap-usa';
import iapCanada from './pages/iap-canada';

/**
 * Every published location page. Add a page by creating its file in ./pages
 * and listing it here; the route, /locations/sitemap.xml and the /locations
 * hub pick it up.
 */
export const locationPages: LocationPageContent[] = [
    ciaUae,
    ciaSaudiArabia,
    ciaQatar,
    ciaKuwait,
    ciaOman,
    ciaBahrain,
    cisaUae,
    cisaSaudiArabia,
    cisaQatar,
    cisaKuwait,
    cisaOman,
    cisaBahrain,
    iapUae,
    iapSaudiArabia,
    iapQatar,
    iapKuwait,
    iapOman,
    iapBahrain,
    ciaUk,
    ciaIreland,
    ciaUsa,
    ciaCanada,
    cisaUk,
    cisaIreland,
    cisaUsa,
    cisaCanada,
    iapUk,
    iapIreland,
    iapUsa,
    iapCanada,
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

    // The footer links come from ./directory, kept apart so the client bundle
    // stays small; make sure it lists exactly the published pages.
    const pageKeys = new Set(locationPages.map(p => `${p.course}|${p.country}|/locations/${p.slug}`));
    const linkKeys = new Set(locationLinkGroups.flatMap(g => g.links.map(l => `${l.course}|${l.country}|${l.href}`)));
    for (const key of pageKeys) if (!linkKeys.has(key)) problems.push(`directory.ts: no footer link for ${key}`);
    for (const key of linkKeys) if (!pageKeys.has(key)) problems.push(`directory.ts: footer link matches no page: ${key}`);

    if (problems.length) {
        throw new Error(`Location page content does not meet the brief:\n  ${problems.join('\n  ')}`);
    }
}
