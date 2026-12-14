import arpitGargImage from '../../assets/about/arpit-garg.webp';
import { BASE_URL } from '../Schema/schemas';
import { COURSE_NAMES } from '../../content/locations';
import type { CourseCode, LocationPageContent } from '../../content/locations/types';
import type { CourseAchievements, Photo } from './achievements';

/*
 * JSON-LD for /locations/<slug>: one @graph per page, structured as in the
 * marketing team's schema brief for the CISA UAE page ("Additional schema for
 * the CISA UAE page. Rest of the pages will follow the same schema").
 *
 * Nodes: WebPage, the credential and its issuing body, RiskMan Consulting,
 * Arpit Garg (Person), the target Country, the Course with its offer, syllabus
 * and instances (and its reviews, see below), the accreditation photos
 * (ImageObject) and the page's FAQs (FAQPage, linked from the WebPage).
 *
 * Reviews: Google treats a Review as invalid for review snippets unless it has
 * a reviewRating or a review date (with the author). The testimonials have
 * neither today, so none is marked up; a testimonial gains a Review only once
 * a genuine rating or date is recorded for it AND shown on the page. Never
 * fill these in with assumed values.
 *
 * Sitewide nodes are referenced by @id, not repeated: #organization and
 * #website come from app/layout.tsx, #breadcrumb from BreadcrumbsSEO.
 *
 * Page-specific values (course description, audience, batches and dates) come
 * from the page's optional `schema` block; without it they fall back to
 * values derived from the page copy.
 */

const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

const ORG_ID = `${BASE_URL}/#organization`;
const WEBSITE_ID = `${BASE_URL}/#website`;
const PERSON_ID = `${BASE_URL}/#arpit-garg`;
const RISKMAN_ID = 'https://www.riskman.in/#organization';

/** ISO 3166-1 alpha-2 code (LocationPageContent.countryCode) -> official country name. */
const COUNTRY_NAMES: Record<string, string> = {
    ae: 'United Arab Emirates',
    sa: 'Saudi Arabia',
    qa: 'Qatar',
    kw: 'Kuwait',
    om: 'Oman',
    bh: 'Bahrain',
    gb: 'United Kingdom',
    ie: 'Ireland',
    us: 'United States',
    ca: 'Canada',
};

/** GPC owns the photos on these pages (confirmed by the site owner). */
const PHOTO_CREDIT = 'Global Professional Certifications';

interface CredentialInfo {
    issuer: { key: string; name: string; alternateName: string; url: string };
    url: string;
    description: string;
}

const CREDENTIALS: Record<CourseCode, CredentialInfo> = {
    cisa: {
        issuer: { key: 'isaca', name: 'ISACA', alternateName: 'Information Systems Audit and Control Association', url: 'https://www.isaca.org/' },
        url: 'https://www.isaca.org/credentialing/cisa',
        description: "ISACA's credential for professionals who audit, control and assure information systems, earned through one exam plus verified experience.",
    },
    cia: {
        issuer: { key: 'iia', name: 'The Institute of Internal Auditors', alternateName: 'The IIA', url: 'https://www.theiia.org/' },
        url: 'https://www.theiia.org/en/certifications/cia/',
        description: "The IIA's global designation for internal auditors, earned by passing three exams plus verified experience.",
    },
    iap: {
        issuer: { key: 'iia', name: 'The Institute of Internal Auditors', alternateName: 'The IIA', url: 'https://www.theiia.org/' },
        url: 'https://www.theiia.org/en/certifications/iap/',
        description: "The IIA's entry-level designation for internal audit practitioners, earned by passing one exam.",
    },
};

export interface SchemaTestimonial {
    name: string;
    title: string;
    quote: string;
    /** ISO date the learner gave the testimonial. Must be shown on the page too. */
    datePublished?: string;
    /** The learner's own 1-5 rating. Must be shown on the page too. */
    rating?: number;
}

/** "Domain 1: Governance and Management of IT (18%)" -> "Governance and Management of IT" */
const topicName = (title: string) => title.replace(/^[^:]{1,20}:\s*/, '').replace(/\s*\(\d+%\)\s*$/, '');

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Drops undefined values so optional fields are left out of the JSON rather than serialised as null. */
const clean = <T extends Record<string, unknown>>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;

export function buildLocationSchema(page: LocationPageContent, testimonials: SchemaTestimonial[], achievements?: CourseAchievements) {
    const course = COURSE_NAMES[page.course];
    const cred = CREDENTIALS[page.course];
    const extra = page.schema ?? {};

    const url = `${BASE_URL}/locations/${page.slug}`;
    const id = (frag: string) => `${url}#${frag}`;
    const credentialId = `${BASE_URL}/#credential-${page.course}`;
    const issuerId = `${BASE_URL}/#${cred.issuer.key}`;
    const courseId = id('course');
    const faqId = id('faq');
    const countryId = `${BASE_URL}/#country-${page.countryCode}`;

    const photos: Photo[] = achievements ? [...(achievements.heroImage ? [achievements.heroImage] : []), ...achievements.photos] : [];
    const primaryImageId = photos[0] ? id(`image-${photos[0].schemaId}`) : undefined;

    // Nested in the Course (so itemReviewed is implied), and only the ones Google can validate.
    const reviews = testimonials
        .filter(t => t.rating !== undefined || t.datePublished)
        .map(t => clean({
            '@type': 'Review',
            '@id': id(`review-${slugify(t.name.split(/\s+/)[0])}`),
            author: { '@type': 'Person', name: t.name, jobTitle: t.title },
            reviewBody: t.quote,
            datePublished: t.datePublished,
            reviewRating: t.rating !== undefined
                ? { '@type': 'Rating', ratingValue: t.rating, bestRating: 5, worstRating: 1 }
                : undefined,
        }));

    const instances = (extra.instances ?? [{ key: 'online', name: `${course.short} Online Live Batch for ${page.country}`, mode: 'Online' as const }]).map(inst => clean({
        '@type': 'CourseInstance',
        '@id': id(`instance-${inst.key}`),
        name: inst.name,
        description: inst.description,
        courseMode: inst.mode,
        inLanguage: 'en',
        startDate: inst.startDate,
        endDate: inst.endDate,
        maximumAttendeeCapacity: inst.capacity,
        instructor: { '@id': PERSON_ID },
        courseSchedule: inst.days || inst.sessions || inst.startTime
            ? clean({
                '@type': 'Schedule',
                repeatFrequency: inst.days ? 'P1W' : undefined,
                byDay: inst.days?.map(d => `https://schema.org/${d}`),
                repeatCount: inst.sessions,
                startTime: inst.startTime,
                endTime: inst.endTime,
                scheduleTimezone: inst.timezone,
            })
            : undefined,
        location: inst.mode === 'Online'
            ? { '@type': 'VirtualLocation', url }
            : clean({
                '@type': 'Place',
                name: inst.venue?.name ?? inst.venue?.locality,
                address: clean({
                    '@type': 'PostalAddress',
                    streetAddress: inst.venue?.streetAddress,
                    addressLocality: inst.venue?.locality,
                    addressCountry: inst.venue?.country,
                }),
            }),
    }));

    const graph = [
        clean({
            '@type': 'WebPage',
            '@id': id('webpage'),
            url,
            name: page.seo.title,
            description: page.seo.description,
            inLanguage: 'en',
            datePublished: extra.datePublished,
            dateModified: extra.dateModified ?? extra.datePublished,
            isPartOf: { '@id': WEBSITE_ID },
            breadcrumb: { '@id': id('breadcrumb') },
            about: { '@id': credentialId },
            mainEntity: { '@id': courseId },
            primaryImageOfPage: primaryImageId ? { '@id': primaryImageId } : undefined,
            mentions: { '@id': issuerId },
            spatialCoverage: { '@id': countryId },
            hasPart: page.faqs.length ? { '@id': faqId } : undefined,
        }),
        {
            '@type': 'Country',
            '@id': countryId,
            name: COUNTRY_NAMES[page.countryCode] ?? page.country,
            identifier: page.countryCode.toUpperCase(),
        },
        {
            '@type': 'Organization',
            '@id': issuerId,
            name: cred.issuer.name,
            alternateName: cred.issuer.alternateName,
            url: cred.issuer.url,
        },
        {
            '@type': 'EducationalOccupationalCredential',
            '@id': credentialId,
            name: course.full,
            description: cred.description,
            url: cred.url,
            credentialCategory: 'certification',
            recognizedBy: { '@id': issuerId },
        },
        {
            '@type': 'Organization',
            '@id': RISKMAN_ID,
            name: 'RiskMan Consulting',
            url: 'https://www.riskman.in/',
        },
        {
            '@type': 'Person',
            '@id': PERSON_ID,
            name: 'Arpit Garg',
            honorificSuffix: 'CA, CIA, CISA',
            jobTitle: 'Co-founding Partner, RiskMan Consulting',
            description: `${course.short} mentor at Global Professional Certifications with 6+ years of mentoring experience and 1,500+ professionals mentored.`,
            image: abs(arpitGargImage),
            worksFor: { '@id': RISKMAN_ID },
            affiliation: { '@id': ORG_ID },
            knowsAbout: [
                COURSE_NAMES.cisa.full,
                COURSE_NAMES.cia.full,
                COURSE_NAMES.iap.full,
                'IT audit',
                'Internal audit',
                'Certification exam preparation',
            ],
            hasCredential: [
                { '@type': 'EducationalOccupationalCredential', name: 'CA', credentialCategory: 'certification' },
                // The page's own credential is a node in this graph; reference it rather than repeat it.
                ...(['cia', 'cisa'] as const).map(c => c === page.course
                    ? { '@id': credentialId }
                    : { '@type': 'EducationalOccupationalCredential', name: COURSE_NAMES[c].full, credentialCategory: 'certification' }),
            ],
            sameAs: ['https://www.linkedin.com/in/arpit-garg-88070560', 'https://www.riskman.in/'],
        },
        clean({
            '@type': 'Course',
            '@id': courseId,
            name: page.seo.title.split('|')[0].trim(),
            description: extra.courseDescription ?? page.seo.description,
            url,
            inLanguage: 'en',
            image: primaryImageId ? { '@id': primaryImageId } : undefined,
            provider: { '@id': ORG_ID },
            // Paid course; the fee itself is shared by advisors, so no price is published.
            offers: {
                '@type': 'Offer',
                category: 'Paid',
                url,
                eligibleRegion: { '@id': countryId },
            },
            // No `instructor` here: schema.org defines it on CourseInstance, not
            // Course. The mentor is linked through each instance instead.
            about: { '@id': credentialId },
            educationalLevel: 'Professional certification preparation',
            audience: clean({
                '@type': 'EducationalAudience',
                educationalRole: extra.audience,
                geographicArea: { '@id': countryId },
            }),
            coursePrerequisites: extra.prerequisites,
            teaches: page.syllabus.parts.map(p => topicName(p.title)),
            syllabusSections: page.syllabus.parts.map(p => ({
                '@type': 'Syllabus',
                name: p.title,
                description: p.bullets.join('; '),
            })),
            hasCourseInstance: instances,
            review: reviews.length ? reviews : undefined,
        }),
        ...photos.map(ph => ({
            '@type': 'ImageObject',
            '@id': id(`image-${ph.schemaId}`),
            url: abs(ph.src),
            contentUrl: abs(ph.src),
            caption: ph.caption,
            description: ph.alt,
            width: ph.width,
            height: ph.height,
            creditText: PHOTO_CREDIT,
            copyrightHolder: { '@id': ORG_ID },
            copyrightNotice: `© ${PHOTO_CREDIT}`,
        })),
        ...(page.faqs.length
            ? [{
                '@type': 'FAQPage',
                '@id': faqId,
                isPartOf: { '@id': id('webpage') },
                mainEntity: page.faqs.map(faq => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
            }]
            : []),
    ];

    return { '@context': 'https://schema.org', '@graph': graph };
}
