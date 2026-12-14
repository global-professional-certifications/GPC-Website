/**
 * Content model for the location landing pages (/locations/<slug>).
 *
 * One file per page in ./pages, registered in ./index.ts. The section order
 * and the length rules come from the marketing brief ("GPC Middle-East
 * Locations"); validate.ts enforces the rules at build time.
 *
 * Headings may wrap one phrase in *asterisks* to render it in the brand
 * accent style (italic, brand blue), e.g. "Who the *CIA* really suits".
 */

export type CourseCode = 'cia' | 'cisa' | 'iap';

export interface Table {
    columns: string[];
    rows: string[][];
}

export interface Source {
    label: string;
    url: string;
}

export interface TitledText {
    title: string;
    text: string;
}

export interface Faq {
    question: string;
    answer: string;
}

export interface LocationPageContent {
    slug: string;
    course: CourseCode;
    /** Display name, e.g. "UAE", "Saudi Arabia". */
    country: string;
    /** ISO 3166-1 alpha-2 code, lower case; preselects the phone country in the enquiry form. */
    countryCode: string;

    seo: {
        title: string;
        description: string;
        /** Target keywords from the brief. Each must appear at least twice in the page text. */
        keywords: string[];
    };

    /** H1 (8–10 words), intro (350–360 characters), contact CTA label. */
    hero: { h1: string; intro: string; cta: string };

    /** "What is CIA" (paragraph 20–25 words). */
    whatIs: { heading: string; paragraph: string };

    /** "Is CIA really for you" bullets + enquiry CTA. */
    fit: { heading: string; intro?: string; bullets: string[]; cta: string };

    /** Eligibility: ~20-word intro, then a table of candidate profiles. */
    eligibility: { heading: string; intro: string; table: Table; note?: string };

    /** Why this certification over a generic audit course: 2–4 short paragraphs. */
    whyNotGeneric: { heading: string; paragraphs: string[] };

    /** GPC's accreditation for the course (CIA: IIA + Gleim; IAP: IIA; CISA: ISACA ATO): paragraph 350–360 characters, then "why it matters". */
    accreditation: { heading: string; paragraph: string; whyItMatters: string };

    /** Syllabus: one block per exam part, with bullets, then an enrolment CTA. */
    syllabus: { heading: string; intro?: string; parts: { title: string; bullets: string[] }[]; cta: string; sources?: Source[] };

    /** Preparation: 6 points, then a career-advisor CTA. */
    preparation: { heading: string; intro?: string; points: TitledText[]; cta: string };

    /** Salary by current role, as a table. */
    salary: { heading: string; intro?: string; table: Table; note?: string; sources: Source[] };

    /** Exam structure per part, with passing score. */
    examStructure: { heading: string; intro?: string; table: Table; notes?: string[]; sources?: Source[] };

    /** Certification cost in the location, as a table. */
    cost: { heading: string; intro?: string; table: Table; notes?: string[]; sources: Source[] };

    /** CIA vs CISA vs IAP comparison table, plus a short verdict. */
    comparison: { heading: string; intro?: string; table: Table; verdict: string };

    /** Why choose GPC: 6 points with sub-headings. */
    whyGpc: { heading: string; points: TitledText[] };

    /** Enquiry section: heading and paragraph, with a "Get Started" button to the contact page form. */
    enquiry: { heading: string; paragraph: string };

    /** Testimonials heading + short line. */
    testimonials: { heading: string; paragraph?: string };

    /** Final CTA (paragraph 160–170 characters). */
    finalCta: { heading: string; paragraph: string; cta: string };

    /** 10 FAQs. */
    faqs: Faq[];

    /**
     * Optional JSON-LD values from the marketing schema brief. Everything here
     * is left out of the markup when unset; see components/Locations/schema.ts.
     */
    schema?: SchemaDetails;

    /**
     * Brief rules this page may miss, with the reason. Only for copy that had
     * to lose wording it cannot replace (visible text is fixed by marketing).
     * Keep it rare: every other rule is still enforced. See validate.ts.
     */
    briefExceptions?: { rules: BriefRule[]; reason: string };
}

/** Brief rules a page can be excused from via `briefExceptions`. */
export type BriefRule = 'hero.intro' | 'accreditation.paragraph' | 'whyGpc.points';

export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface CourseInstanceDetails {
    /** Fragment for the instance's @id: <page url>#instance-<key>. */
    key: string;
    name: string;
    description?: string;
    mode: 'Online' | 'Onsite' | 'Blended';
    /** ISO dates (YYYY-MM-DD) and 24-hour times (HH:MM). Leave unset until the batch is scheduled. */
    startDate?: string;
    endDate?: string;
    startTime?: string;
    endTime?: string;
    /** IANA time zone for the times, e.g. "Asia/Dubai". */
    timezone?: string;
    /** Weekly class days. */
    days?: Weekday[];
    /** Total number of sessions, for a fixed-length cohort. */
    sessions?: number;
    capacity?: number;
    /** In-person venue; ignored for Online. */
    venue?: { name?: string; streetAddress?: string; locality: string; country: string };
}

export interface SchemaDetails {
    /** ISO dates (YYYY-MM-DD). dateModified falls back to datePublished. */
    datePublished?: string;
    dateModified?: string;
    /** Course description; defaults to seo.description. */
    courseDescription?: string;
    /** EducationalAudience role, e.g. "IT auditors ... in the UAE". */
    audience?: string;
    prerequisites?: string;
    /** Defaults to one online instance. */
    instances?: CourseInstanceDetails[];
}
