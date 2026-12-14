import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocationPage from '../../../../src/components/Locations/LocationPage';
import { ACHIEVEMENTS } from '../../../../src/components/Locations/achievements';
import { assertLocationPagesValid, getLocationPage, locationPages } from '../../../../src/content/locations';
import { client } from '../../../../src/lib/sanity/client';
import { EXCEPTIONAL_QUERY } from '../../../../src/lib/sanity/successQueries';
import type { CmsList } from '../../../../src/types/cms';

/*
 * /locations/<slug>: course landing pages per country (CIA/CISA/IAP in the
 * Middle East, UK, Ireland, USA and Canada). Content lives in src/content/locations; only the slugs listed
 * there exist, everything else 404s.
 */

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

/** Copy is static; the CIA Exceptionals list comes from Sanity and refreshes at most once a minute. */
export const revalidate = 60;

export function generateStaticParams() {
    // Fails the build if any page breaks the marketing brief's rules.
    assertLocationPagesValid();
    return locationPages.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
    const { slug } = await params;
    const page = getLocationPage(slug);
    if (!page) return {};

    const url = `/locations/${page.slug}`;

    // Share preview: the course's hero photo; IAP has none, so it uses the GPC logo.
    const hero = ACHIEVEMENTS[page.course]?.heroImage;
    const image = hero
        ? { url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }
        : { url: '/logo.png', alt: 'Global Professional Certifications' };

    return {
        title: page.seo.title,
        description: page.seo.description,
        keywords: page.seo.keywords,
        alternates: { canonical: url },
        openGraph: { title: page.seo.title, description: page.seo.description, url, type: 'website', images: [image] },
        twitter: { card: 'summary_large_image', title: page.seo.title, description: page.seo.description, images: [image] },
    };
}

export default async function Page({ params }: RouteProps) {
    const { slug } = await params;
    const page = getLocationPage(slug);
    if (!page) notFound();

    // Same Sanity documents as the "CIA Exceptionals" section on /success.
    const exceptionalPerformers = page.course === 'cia' ? await client.fetch<CmsList>(EXCEPTIONAL_QUERY) : [];

    return <LocationPage page={page} exceptionalPerformers={exceptionalPerformers ?? []} />;
}
