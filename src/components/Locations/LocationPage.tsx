import React from 'react';
import { FaCheckCircle, FaChevronDown } from 'react-icons/fa';
import { Link } from '../routing';
import StatsBar from '../Stats/StatsBar';
import MentorShowcase from '../About/MentorShowcase';
import GoogleReviews from '../GoogleReviews/GoogleReviews';
import { testimonials } from '../Testimonials/TestimonialsShowcase';
import { cisaTestimonials } from '../Testimonials/cisaTestimonials';
import { SchemaMarkup, getFAQSchema } from '../Schema';
import { BASE_URL } from '../Schema/schemas';
import ExceptionalPerformances from '../SuccessStories/ExceptionalPerformances';
import { ACHIEVEMENTS } from './achievements';
import { AccentText, CtaLink, DataTable, Lead, Notes, Section, SectionHeading, Sources } from './ui';
import { COURSE_NAMES, locationPages } from '../../content/locations';
import type { LocationPageContent } from '../../content/locations/types';
import type { CmsList } from '../../types/cms';

/*
 * Template for /locations/<slug>. Section order follows the marketing brief
 * ("GPC Middle-East Locations"); all copy comes from src/content/locations.
 */

// Enquiries go to the form on the contact page; location pages carry no form of their own.
const ENQUIRE_HREF = '/contact#enquiry-form';
const WHATSAPP_NUMBER = '918736083099';

// Enrolment pages exist for CIA and CISA; IAP enrolment goes through the enquiry form.
const ENROL_HREF: Record<string, string> = { cia: '/cia-enrollment', cisa: '/cisa-enrollment' };

const whatsappHref = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Bolds a short lead-in label such as "Why it matters:" at the start of a paragraph. */
function LeadInLabel({ text }: { text: string }) {
    const m = text.match(/^([^:]{3,30}:)\s(.*)$/s);
    if (!m) return <>{text}</>;
    return <><strong className="font-semibold text-gray-900">{m[1]}</strong> {m[2]}</>;
}

interface LocationTestimonial { quote: string; name: string; title: string; image?: string; country?: string }

/*
 * CISA pages show CISA learners. CIA and IAP pages show the CIA learners from
 * the homepage showcase: the site has no IAP testimonials yet, so IAP copy
 * must not present these as IAP learners.
 */
const TESTIMONIALS_BY_COURSE: Record<string, LocationTestimonial[]> = {
    cia: testimonials,
    iap: testimonials,
    cisa: cisaTestimonials.map(t => ({ quote: t.quote, name: t.author, title: `${t.role}, ${t.companyname}`, country: t.country })),
};

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

const courseSchema = (p: LocationPageContent) => ({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: p.seo.title.split('|')[0].trim(),
    description: p.seo.description,
    url: `${BASE_URL}/locations/${p.slug}`,
    provider: { '@type': 'EducationalOrganization', name: 'Global Professional Certifications', sameAs: BASE_URL },
    educationalCredentialAwarded: COURSE_NAMES[p.course].full,
    hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'Online',
        instructor: { '@type': 'Person', name: 'Arpit Garg' },
    },
});

export default function LocationPage({ page, exceptionalPerformers = [] }: { page: LocationPageContent; exceptionalPerformers?: CmsList }) {
    const course = COURSE_NAMES[page.course];
    const achievements = ACHIEVEMENTS[page.course];

    const localFirst = [...TESTIMONIALS_BY_COURSE[page.course]].sort((a, b) => Number(b.country === page.country) - Number(a.country === page.country)).slice(0, 3);

    const related = locationPages.filter(p => p.slug !== page.slug && (p.course === page.course || p.country === page.country));

    return (
        <article className="font-poppins">
            <SchemaMarkup schema={[courseSchema(page), getFAQSchema(page.faqs)]} />

            {/* Hero + statistics */}
            <div className="relative">
                <header className="bg-brand-blue px-4 md:px-8 pt-14 md:pt-20 pb-24 md:pb-32">
                    <div className={`max-w-6xl mx-auto grid gap-10 items-center ${achievements ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
                        <div className={achievements ? 'text-center lg:text-left' : 'max-w-4xl mx-auto text-center'}>
                            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white">
                                <AccentText text={page.hero.h1} dark />
                            </h1>
                            <p className="mt-6 text-sm md:text-lg leading-relaxed text-gray-200 text-pretty">{page.hero.intro}</p>
                            <div className={`mt-8 flex ${achievements ? 'justify-center lg:justify-start' : 'justify-center'}`}>
                                <CtaLink href={ENQUIRE_HREF} variant="primary">{page.hero.cta}</CtaLink>
                            </div>
                        </div>
                        {achievements && (
                            <figure className="mx-auto w-full max-w-md lg:max-w-none">
                                <div className="rounded-2xl bg-white/10 p-2 ring-1 ring-white/20 backdrop-blur-sm">
                                    <img
                                        src={achievements.heroImage.src}
                                        alt={achievements.heroImage.alt}
                                        width={achievements.heroImage.width}
                                        height={achievements.heroImage.height}
                                        fetchPriority="high"
                                        className="w-full h-auto rounded-xl"
                                    />
                                </div>
                                <figcaption className="mt-3 text-center text-xs md:text-sm text-gray-300">{achievements.heroImage.caption}</figcaption>
                            </figure>
                        )}
                    </div>
                </header>
                <StatsBar />
            </div>

            {/* What is the certification */}
            <Section tone="white" className="pt-20 md:pt-28">
                <div className="max-w-3xl mx-auto text-center">
                    <SectionHeading text={page.whatIs.heading} center />
                    <Lead className="mt-5 text-base md:text-lg">{page.whatIs.paragraph}</Lead>
                    <Link to={course.coursePath} className="mt-5 inline-block text-sm font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-purple">
                        See the full {course.short} programme
                    </Link>
                </div>
            </Section>

            {/* Is it for you */}
            <Section tone="gray">
                <SectionHeading text={page.fit.heading} />
                {page.fit.intro && <Lead className="mt-4 max-w-3xl">{page.fit.intro}</Lead>}
                <ul className="mt-8 grid gap-4 md:grid-cols-2">
                    {page.fit.bullets.map((b, i) => (
                        <li key={i} className="flex gap-3 rounded-xl bg-white p-4 md:p-5 border border-gray-200 shadow-sm">
                            <FaCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-purple" aria-hidden="true" />
                            <span className="text-sm md:text-[15px] text-gray-700 leading-relaxed">{b}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-8">
                    <CtaLink href={ENQUIRE_HREF}>{page.fit.cta}</CtaLink>
                </div>
            </Section>

            {/* Eligibility */}
            <Section tone="white">
                <SectionHeading text={page.eligibility.heading} />
                <Lead className="mt-4 max-w-3xl">{page.eligibility.intro}</Lead>
                <div className="mt-8">
                    <DataTable table={page.eligibility.table} caption={`${course.short} eligibility by candidate profile`} />
                </div>
                {page.eligibility.note && <Notes notes={[page.eligibility.note]} />}
            </Section>

            {/* Why this certification over a generic course */}
            <Section tone="gray">
                <div className="max-w-3xl">
                    <SectionHeading text={page.whyNotGeneric.heading} />
                    <div className="mt-6 space-y-4">
                        {page.whyNotGeneric.paragraphs.map((para, i) => <Lead key={i}>{para}</Lead>)}
                    </div>
                </div>
            </Section>

            {/* Accreditation: IIA + Gleim (CIA, IAP) or ISACA (CISA) */}
            <Section tone="white">
                <div className="grid gap-8 md:grid-cols-2 md:items-start">
                    <div>
                        <SectionHeading text={page.accreditation.heading} />
                        <Lead className="mt-5">{page.accreditation.paragraph}</Lead>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-[#F4EFFE] to-[#FAF8FF] p-6 md:p-8 border border-[#E4DAFB]">
                        <p className="text-sm md:text-base text-gray-800 leading-relaxed">
                            <LeadInLabel text={page.accreditation.whyItMatters} />
                        </p>
                    </div>
                </div>
            </Section>

            {/* Recognition and results: real awards, photos and published GPC figures */}
            {achievements && (
                // White, like the accreditation section above: the two read as one block.
                <Section tone="white" className="pt-0 md:pt-0">
                    <SectionHeading text={achievements.heading} center />
                    {achievements.photoBeside && achievements.photos.length === 1 ? (
                        // Highlights stacked on the left, the one photo at half width on the right.
                        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-center">
                            <div className="grid gap-4">
                                {achievements.highlights.map(h => (
                                    <div key={h.value} className="flex items-center gap-5 rounded-2xl bg-white p-5 border border-gray-200 shadow-sm">
                                        <p className="w-40 shrink-0 text-2xl font-bold text-brand-purple">{h.value}</p>
                                        <p className="text-sm text-gray-600 leading-relaxed">{h.label}</p>
                                    </div>
                                ))}
                            </div>
                            <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm">
                                <img src={achievements.photos[0].src} alt={achievements.photos[0].alt} width={achievements.photos[0].width} height={achievements.photos[0].height} loading="lazy" className="w-full h-auto" />
                                <figcaption className="px-4 py-3 text-xs md:text-sm text-gray-600">{achievements.photos[0].caption}</figcaption>
                            </figure>
                        </div>
                    ) : (
                        <>
                            <div className="mt-10 grid gap-4 md:grid-cols-3">
                                {achievements.highlights.map(h => (
                                    <div key={h.value} className="rounded-2xl bg-white p-6 border border-gray-200 shadow-sm text-center">
                                        <p className="text-3xl md:text-4xl font-bold text-brand-purple">{h.value}</p>
                                        <p className="mt-2 text-sm text-gray-600 leading-relaxed">{h.label}</p>
                                    </div>
                                ))}
                            </div>
                            {achievements.photos.length > 0 && (
                                <div className={achievements.photos.length > 1 ? 'mt-8 grid gap-5 md:grid-cols-5 md:items-start' : 'mt-8 max-w-4xl mx-auto'}>
                                    {achievements.photos.map((ph, i) => (
                                        <figure key={ph.src} className={`overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm ${achievements.photos.length > 1 ? (i === 0 ? 'md:col-span-3' : 'md:col-span-2') : ''}`}>
                                            <img src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} loading="lazy" className="w-full h-auto" />
                                            <figcaption className="px-4 py-3 text-xs md:text-sm text-gray-600">{ph.caption}</figcaption>
                                        </figure>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </Section>
            )}

            {/* Syllabus */}
            <Section tone="gray">
                <SectionHeading text={page.syllabus.heading} />
                {page.syllabus.intro && <Lead className="mt-4 max-w-3xl">{page.syllabus.intro}</Lead>}
                <div className={`mt-8 grid gap-5 ${page.syllabus.parts.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                    {page.syllabus.parts.map(part => (
                        <div key={part.title} className="rounded-2xl bg-white p-6 border border-gray-200 shadow-sm">
                            <h3 className="text-base md:text-lg font-bold text-gray-900">{part.title}</h3>
                            <ul className="mt-4 space-y-2.5">
                                {part.bullets.map(b => (
                                    <li key={b} className="flex gap-2.5 text-sm text-gray-700 leading-snug">
                                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-purple" aria-hidden="true" />
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <Sources sources={page.syllabus.sources} />
                <div className="mt-8">
                    <CtaLink href={ENROL_HREF[page.course] ?? ENQUIRE_HREF} variant="primary">{page.syllabus.cta}</CtaLink>
                </div>
            </Section>

            {/* Preparation */}
            <Section tone="white">
                <SectionHeading text={page.preparation.heading} />
                {page.preparation.intro && <Lead className="mt-4 max-w-3xl">{page.preparation.intro}</Lead>}
                <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {page.preparation.points.map((pt, i) => (
                        <li key={pt.title} className="rounded-2xl border border-gray-200 p-6 shadow-sm">
                            <span className="text-3xl font-bold text-brand-purple/30 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                            <h3 className="mt-2 text-base md:text-lg font-bold text-gray-900">{pt.title}</h3>
                            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{pt.text}</p>
                        </li>
                    ))}
                </ol>
                <div className="mt-8">
                    <CtaLink
                        href={whatsappHref(`Hi GPC Team, I'd like to discuss ${course.short} preparation from ${page.country}.`)}
                        variant="outline"
                        external
                    >
                        {page.preparation.cta}
                    </CtaLink>
                </div>
            </Section>

            {/* Salary */}
            <Section tone="gray">
                <SectionHeading text={page.salary.heading} />
                {page.salary.intro && <Lead className="mt-4 max-w-3xl">{page.salary.intro}</Lead>}
                <div className="mt-8">
                    <DataTable table={page.salary.table} caption={`${course.short} career salaries in ${page.country}`} />
                </div>
                {page.salary.note && <Notes notes={[page.salary.note]} />}
                <Sources sources={page.salary.sources} />
            </Section>

            {/* Exam structure */}
            <Section tone="white">
                <SectionHeading text={page.examStructure.heading} />
                {page.examStructure.intro && <Lead className="mt-4 max-w-3xl">{page.examStructure.intro}</Lead>}
                <div className="mt-8">
                    <DataTable table={page.examStructure.table} caption={`${course.short} exam structure`} />
                </div>
                <Notes notes={page.examStructure.notes} />
                <Sources sources={page.examStructure.sources} />
            </Section>

            {/* Cost */}
            <Section tone="gray">
                <SectionHeading text={page.cost.heading} />
                {page.cost.intro && <Lead className="mt-4 max-w-3xl">{page.cost.intro}</Lead>}
                <div className="mt-8">
                    <DataTable table={page.cost.table} caption={`${course.short} certification cost in ${page.country}`} />
                </div>
                <Notes notes={page.cost.notes} />
                <Sources sources={page.cost.sources} />
            </Section>

            {/* Comparison */}
            <Section tone="white">
                <SectionHeading text={page.comparison.heading} />
                {page.comparison.intro && <Lead className="mt-4 max-w-3xl">{page.comparison.intro}</Lead>}
                <div className="mt-8">
                    <DataTable table={page.comparison.table} caption="CIA, CISA and IAP compared" />
                </div>
                <div className="mt-6 rounded-2xl border-l-4 border-brand-purple bg-[#FAF8FF] p-5 md:p-6">
                    <p className="text-sm md:text-base text-gray-800 leading-relaxed">{page.comparison.verdict}</p>
                </div>
            </Section>

            {/* Why GPC */}
            <Section tone="gray">
                <SectionHeading text={page.whyGpc.heading} center />
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {page.whyGpc.points.map(pt => (
                        <div key={pt.title} className="rounded-2xl bg-white p-6 border border-gray-200 shadow-sm">
                            <h3 className="text-base md:text-lg font-bold text-gray-900">{pt.title}</h3>
                            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{pt.text}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Enquiry: sends visitors to the contact page form */}
            <Section id="enquire" tone="white">
                <div className="max-w-3xl mx-auto text-center">
                    <SectionHeading text={page.enquiry.heading} center />
                    <Lead className="mt-4 text-center">{page.enquiry.paragraph}</Lead>
                    <div className="mt-8">
                        <CtaLink href={ENQUIRE_HREF} variant="primary">Get Started</CtaLink>
                    </div>
                </div>
            </Section>

            {/* Mentor */}
            <MentorShowcase />

            {/* Fast-track CIA achievers, same data as /success */}
            {page.course === 'cia' && <ExceptionalPerformances performers={exceptionalPerformers} />}

            {/* Testimonials */}
            <Section tone="white">
                <SectionHeading text={page.testimonials.heading} center />
                {page.testimonials.paragraph && <Lead className="mt-4 text-center">{page.testimonials.paragraph}</Lead>}
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {localFirst.map(t => (
                        <figure key={t.name} className="flex flex-col justify-between rounded-2xl bg-white p-6 border border-gray-200 shadow-sm">
                            <blockquote className="text-sm md:text-base text-gray-800 leading-relaxed">“{t.quote}”</blockquote>
                            <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                                {t.image ? (
                                    <img src={t.image} alt={t.name} loading="lazy" width="48" height="48" className="h-12 w-12 rounded-full object-cover border-2 border-brand-blue" />
                                ) : (
                                    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-blue text-sm font-semibold text-white">{initials(t.name)}</span>
                                )}
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                                    <p className="text-xs text-gray-600">{t.title}</p>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </Section>

            {/* Google reviews */}
            <GoogleReviews />

            {/* Final CTA */}
            <section className="px-4 md:px-8 py-14 md:py-20">
                <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-brand-blue to-brand-dark px-6 py-12 md:px-16 md:py-16 text-center">
                    <SectionHeading text={page.finalCta.heading} center dark />
                    <p className="mt-5 text-sm md:text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto text-balance">{page.finalCta.paragraph}</p>
                    <div className="mt-8 flex justify-center">
                        <CtaLink href={ENQUIRE_HREF} variant="primary">{page.finalCta.cta}</CtaLink>
                    </div>
                </div>
            </section>

            {/* FAQs: native <details> so answers are in the HTML for crawlers and work without JS */}
            <Section tone="gray">
                <SectionHeading text="Frequently Asked *Questions*" center />
                <div className="mt-10 max-w-4xl mx-auto divide-y divide-gray-300 border-y border-gray-300">
                    {page.faqs.map(faq => (
                        <details key={faq.question} className="group py-4 px-2">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left [&::-webkit-details-marker]:hidden">
                                <h3 className="text-sm md:text-lg font-semibold text-gray-800">{faq.question}</h3>
                                <FaChevronDown className="h-3 w-3 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180 group-open:text-brand-blue" aria-hidden="true" />
                            </summary>
                            <p className="mt-3 text-sm md:text-base text-gray-600 leading-relaxed">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </Section>

            {/* Internal links to sibling location pages */}
            {related.length > 0 && (
                <Section tone="white">
                    <h2 className="text-lg md:text-xl font-bold text-gray-900">More courses and locations</h2>
                    <ul className="mt-4 flex flex-wrap gap-3">
                        {related.map(p => (
                            <li key={p.slug}>
                                <Link to={`/locations/${p.slug}`} className="inline-block rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:border-brand-blue hover:text-brand-blue">
                                    {COURSE_NAMES[p.course].short} in {p.country}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Section>
            )}
        </article>
    );
}
