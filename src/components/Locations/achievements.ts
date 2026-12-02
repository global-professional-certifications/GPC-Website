import type { CourseCode } from '../../content/locations/types';
import iiaAward from '../../assets/home/gpc-iia-award.webp';
import ciaAchievers from '../../assets/home/cia-achievers-opt.webp';

/*
 * Real recognition and results shown on location pages, per course.
 *
 * Only material GPC already publishes elsewhere on the site: the IIA India
 * Delhi Branch award photo and the "200+ CIAs in 18 months" figure
 * (IIARecognitionSection.tsx) and the CIA achievers collage (Home.tsx). Keep
 * it that way: no stock photos, no figures without a source.
 *
 * CISA and IAP get their own entries when those pages are written (e.g. the
 * ISACA partnership photo for CISA). A course without an entry simply renders
 * without the photo hero and achievements section.
 */

export interface Photo {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
}

export interface CourseAchievements {
    heroImage: Photo;
    heading: string;
    highlights: { value: string; label: string }[];
    /** With several photos the first is shown wider on desktop; a single photo is centred. */
    photos: Photo[];
}

const IIA_AWARD: Photo = {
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
                src: ciaAchievers,
                alt: 'Collage of Certified Internal Auditors who prepared with Global Professional Certifications',
                caption: 'Some of the CIAs who prepared with GPC',
                width: 900,
                height: 506,
            },
        ],
    },
};
