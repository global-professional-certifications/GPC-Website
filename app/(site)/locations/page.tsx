import type { Metadata } from 'next';
import { Link } from '../../../src/components/routing';
import { COURSE_NAMES, locationPages } from '../../../src/content/locations';
import type { CourseCode } from '../../../src/content/locations/types';

/*
 * /locations hub. Lists every location page, grouped by course, so the pages
 * are linked from one crawlable place and the breadcrumb's middle step
 * (Home > Locations > page) resolves to a real page.
 */

export const metadata: Metadata = {
    title: 'CIA, CISA & IAP Courses by Location | GPC',
    description: 'Find CIA, CISA and IAP certification training for professionals in the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, the UK, Ireland, the USA and Canada with Global Professional Certifications.',
    alternates: { canonical: '/locations' },
};

const COURSE_ORDER: CourseCode[] = ['cia', 'cisa', 'iap'];

export default function Page() {
    return (
        <div className="font-poppins px-4 md:px-8 py-14 md:py-20">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                    Courses by <span className="text-brand-blue font-normal italic">Location</span>
                </h1>
                <p className="mt-4 text-gray-600 text-sm md:text-base max-w-2xl">
                    Certification training for professionals across the Middle East, the UK, Ireland, the USA and Canada, with live online classes and mentor support.
                </p>

                {COURSE_ORDER.map(code => {
                    const pages = locationPages.filter(p => p.course === code);
                    if (!pages.length) return null;
                    return (
                        <section key={code} className="mt-10">
                            <h2 className="text-xl md:text-2xl font-bold text-gray-900">{COURSE_NAMES[code].full}</h2>
                            <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                                {pages.map(p => (
                                    <li key={p.slug}>
                                        <Link
                                            to={`/locations/${p.slug}`}
                                            className="block rounded-xl border border-gray-200 px-5 py-4 text-gray-800 hover:border-brand-blue hover:text-brand-blue transition-colors"
                                        >
                                            {COURSE_NAMES[code].short} course in {p.country}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
