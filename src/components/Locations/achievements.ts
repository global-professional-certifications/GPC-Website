import type { CourseCode } from '../../content/locations/types';
import iiaAward from '../../assets/home/gpc-iia-award.webp';
import ciaAchievers from '../../assets/home/cia-achievers-opt.webp';
import isacaAccreditation from '../../assets/home/isaca-accreditation.webp';
import isacaPartnership from '../../assets/home/isaca-gpc-partnership.webp';

/*
 * Real recognition and results shown on location pages, per course.
 *
 * Only material GPC already publishes elsewhere on the site: the IIA India
 * Delhi Branch award photo and the "200+ CIAs in 18 months" figure
 * (IIARecognitionSection.tsx) and the CIA achievers collage (Home.tsx). Keep
 * it that way: no stock photos, no figures without a source.
 *
 * CISA uses the ISACA Accredited Training Organization photos and claim
 * (ISACAAccreditationSection.tsx, DubaiCisaLandingPage.tsx). IAP uses the IIA
 * award: GPC is an IIA India Authorized Learning Partner for CIA and IAP
 * (Iap.tsx), but the IAP page carries no CIA imagery or CIA-only figures. A
 * course without an entry renders without the photo hero and this section.
 */

export interface Photo {
    /** Fragment for the photo's JSON-LD ImageObject: <page url>#image-<schemaId>. */
    schemaId: string;
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
}

export interface CourseAchievements {
    /** Optional: without it the hero is centred text only. */
    heroImage?: Photo;
    heading: string;
    highlights: { value: string; label: string }[];
    /** With several photos the first is shown wider on desktop; a single photo is centred. */
    photos: Photo[];
    /** Show a single photo beside the highlights (stacked on the left) instead of full width below them. */
    photoBeside?: boolean;
}

const IIA_AWARD: Photo = {
    schemaId: 'iia-award',
    src: iiaAward,
    alt: 'IIA India Delhi Branch award naming Global Professional Certifications Best Performing Learning Partner – Shining Star',
    caption: 'Best Performing Learning Partner – Shining Star, The IIA India (Delhi Branch), September 2026',
    width: 1100,
    height: 689,
};

export const ACHIEVEMENTS: Partial<Record<CourseCode, CourseAchievements>> = {
    cia: {
        heroImage: IIA_AWARD,
        heading: 'Recognised by The IIA, *Proven by Results*',
        highlights: [
            { value: '200+', label: 'professionals earned their CIA in 18 months after learning with GPC' },
            { value: 'Shining Star', label: 'Best Performing Learning Partner, The IIA India (Delhi Branch), 2026' },
            { value: 'IIA India', label: 'Authorized Learning Partner for CIA preparation' },
        ],
        photos: [
            {
                schemaId: 'cia-achievers',
                src: ciaAchievers,
                alt: 'Collage of Certified Internal Auditors who prepared with Global Professional Certifications',
                caption: 'Some of the CIAs who prepared with GPC',
                width: 900,
                height: 506,
            },
        ],
    },
    cisa: {
        heroImage: {
            schemaId: 'isaca-meeting',
            src: isacaAccreditation,
            alt: 'GPC team with the ISACA representative at the ISACA accreditation meeting',
            caption: 'GPC recognised by ISACA as an Accredited Training Organization',
            width: 1100,
            height: 772,
        },
        heading: 'Accredited by *ISACA*, Mentored by a CISA',
        highlights: [
            { value: 'ISACA', label: 'Accredited Training Organization for CISA preparation' },
            { value: 'CA, CIA, CISA', label: 'Credentials of Arpit Garg, the mentor behind our CISA programme' },
            { value: '1,500+', label: 'professionals mentored by Arpit Garg' },
        ],
        photos: [
            {
                schemaId: 'isaca-partnership',
                src: isacaPartnership,
                alt: "ISACA and GPC representatives marking GPC's accreditation as an ISACA Accredited Training Organization",
                caption: "Marking GPC's accreditation as an ISACA Accredited Training Organization",
                width: 1100,
                height: 772,
            },
        ],
        photoBeside: true,
    },
    iap: {
        // No hero photo: the IIA award photo is CIA imagery and must not appear on IAP pages.
        heading: 'Learn the IIA Route with an *IIA Learning Partner*',
        highlights: [
            { value: 'IIA India', label: 'Authorized Learning Partner for CIA and IAP preparation' },
            { value: 'Shining Star', label: 'Best Performing Learning Partner, The IIA India (Delhi Branch), 2026' },
            { value: '1,500+', label: 'professionals mentored by Arpit Garg' },
        ],
        photos: [],
    },
};
