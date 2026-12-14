import type { MetadataRoute } from 'next';
import { locationPages } from '../../../src/content/locations';
import { BASE_URL } from '../../../src/components/Schema/schemas';

/*
 * Served at /locations/sitemap.xml and listed in public/robots.txt. Kept apart
 * from the hand-maintained public/sitemap.xml so new location pages are
 * included automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${BASE_URL}/locations`, changeFrequency: 'monthly', priority: 0.7 },
        ...locationPages.map(p => {
            // Same date the page's WebPage schema carries, so the two never disagree.
            const lastModified = p.schema?.dateModified ?? p.schema?.datePublished;
            return {
                url: `${BASE_URL}/locations/${p.slug}`,
                ...(lastModified ? { lastModified } : {}),
                changeFrequency: 'monthly' as const,
                priority: 0.8,
            };
        }),
    ];
}
