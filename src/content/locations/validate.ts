import type { BriefRule, LocationPageContent, Table } from './types';
import { COUNTRY_NAMES } from './countries';

/**
 * Checks a location page against the marketing brief's rules. Returns a list
 * of problems (empty when the page is valid). Called from generateStaticParams,
 * so a page that breaks the brief fails the build instead of going live.
 *
 * Lengths count every character, including spaces and punctuation, as the
 * brief requires.
 */

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const plain = (s: string) => s.replace(/\*/g, '');

/** A real calendar date written as YYYY-MM-DD. */
const isIsoDate = (d?: string) => !!d && /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(`${d}T00:00:00Z`).toISOString().startsWith(d);

const tableText = (t: Table) => [...t.columns, ...t.rows.flat()];

/** Every piece of text a visitor can read on the page. */
export const visibleText = (p: LocationPageContent): string[] => [
    p.hero.h1, p.hero.intro, p.hero.cta,
    p.whatIs.heading, p.whatIs.paragraph,
    p.fit.heading, p.fit.intro ?? '', ...p.fit.bullets, p.fit.cta,
    p.eligibility.heading, p.eligibility.intro, ...tableText(p.eligibility.table), p.eligibility.note ?? '',
    p.whyNotGeneric.heading, ...p.whyNotGeneric.paragraphs,
    p.accreditation.heading, p.accreditation.paragraph, p.accreditation.whyItMatters,
    p.syllabus.heading, p.syllabus.intro ?? '', ...p.syllabus.parts.flatMap(x => [x.title, ...x.bullets]), p.syllabus.cta,
    p.preparation.heading, p.preparation.intro ?? '', ...p.preparation.points.flatMap(x => [x.title, x.text]), p.preparation.cta,
    p.salary.heading, p.salary.intro ?? '', ...tableText(p.salary.table), p.salary.note ?? '',
    p.examStructure.heading, p.examStructure.intro ?? '', ...tableText(p.examStructure.table), ...(p.examStructure.notes ?? []),
    p.cost.heading, p.cost.intro ?? '', ...tableText(p.cost.table), ...(p.cost.notes ?? []),
    p.comparison.heading, p.comparison.intro ?? '', ...tableText(p.comparison.table), p.comparison.verdict,
    p.whyGpc.heading, ...p.whyGpc.points.flatMap(x => [x.title, x.text]),
    p.enquiry.heading, p.enquiry.paragraph,
    p.testimonials.heading, p.testimonials.paragraph ?? '',
    p.finalCta.heading, p.finalCta.paragraph, p.finalCta.cta,
    ...p.faqs.flatMap(f => [f.question, f.answer]),
].map(plain);

const countOccurrences = (haystack: string, needle: string) => {
    const h = haystack.toLowerCase();
    const n = needle.toLowerCase();
    let count = 0;
    for (let i = h.indexOf(n); i !== -1; i = h.indexOf(n, i + n.length)) count++;
    return count;
};

export function validateLocationPage(p: LocationPageContent): string[] {
    const errors: string[] = [];
    const between = (label: string, value: number, min: number, max: number, unit: string) => {
        if (value < min || value > max) errors.push(`${label}: ${value} ${unit} (needs ${min}–${max})`);
    };
    const exactly = (label: string, value: number, n: number) => {
        if (value !== n) errors.push(`${label}: has ${value} (needs ${n})`);
    };
    const tableShape = (label: string, t: Table) => {
        t.rows.forEach((r, i) => {
            if (r.length !== t.columns.length) errors.push(`${label} row ${i + 1}: ${r.length} cells for ${t.columns.length} columns`);
        });
    };

    // A page may be excused from specific rules, with a stated reason (see types.ts).
    const excused = new Set<BriefRule>(p.briefExceptions?.rules ?? []);
    if (p.briefExceptions && !p.briefExceptions.reason.trim()) errors.push('briefExceptions: needs a reason');

    between('hero.h1', words(plain(p.hero.h1)), 8, 10, 'words');
    if (!excused.has('hero.intro')) between('hero.intro', p.hero.intro.length, 350, 360, 'characters');
    between('whatIs.paragraph', words(p.whatIs.paragraph), 20, 25, 'words');
    if (p.fit.bullets.length < 3) errors.push('fit.bullets: needs at least 3 bullet points');
    between('eligibility.intro', words(p.eligibility.intro), 18, 22, 'words (brief: ~20)');
    between('whyNotGeneric.paragraphs', p.whyNotGeneric.paragraphs.length, 2, 4, 'paragraphs');
    if (!excused.has('accreditation.paragraph')) between('accreditation.paragraph', p.accreditation.paragraph.length, 350, 360, 'characters');
    exactly('preparation.points', p.preparation.points.length, 6);
    if (!excused.has('whyGpc.points')) exactly('whyGpc.points', p.whyGpc.points.length, 6);
    between('finalCta.paragraph', p.finalCta.paragraph.length, 160, 170, 'characters');
    exactly('faqs', p.faqs.length, 10);

    tableShape('eligibility.table', p.eligibility.table);
    tableShape('salary.table', p.salary.table);
    tableShape('examStructure.table', p.examStructure.table);
    tableShape('cost.table', p.cost.table);
    tableShape('comparison.table', p.comparison.table);

    // Brief: "Use every target keyword naturally at least 2 times".
    const text = visibleText(p).join('\n');
    for (const kw of p.seo.keywords) {
        const n = countOccurrences(text, kw);
        if (n < 2) errors.push(`keyword "${kw}": used ${n} time(s) (needs at least 2)`);
    }

    // Structured data (components/Locations/schema.ts): every page carries its
    // own schema block with real dates, and a country the schema can name.
    if (!COUNTRY_NAMES[p.countryCode]) errors.push(`countryCode "${p.countryCode}": not listed in countries.ts`);
    const s = p.schema;
    if (!s) {
        errors.push('schema: missing (copy the block from another page of the same course and adapt it)');
    } else {
        if (!isIsoDate(s.datePublished)) errors.push('schema.datePublished: needs a YYYY-MM-DD date');
        if (s.dateModified !== undefined && !isIsoDate(s.dateModified)) errors.push('schema.dateModified: needs a YYYY-MM-DD date');
        if (isIsoDate(s.datePublished) && isIsoDate(s.dateModified) && s.dateModified! < s.datePublished!) errors.push('schema.dateModified: earlier than datePublished');
        if (!s.courseDescription?.trim()) errors.push('schema.courseDescription: missing');
        if (!s.audience?.trim()) errors.push('schema.audience: missing');
        if (!s.prerequisites?.trim()) errors.push('schema.prerequisites: missing');
        if (!s.instances?.length) errors.push('schema.instances: needs at least one batch');
        const keys = new Set<string>();
        for (const inst of s.instances ?? []) {
            if (keys.has(inst.key)) errors.push(`schema.instances: duplicate key "${inst.key}"`);
            keys.add(inst.key);
            for (const d of [inst.startDate, inst.endDate]) if (d !== undefined && !isIsoDate(d)) errors.push(`schema.instances[${inst.key}]: "${d}" is not a YYYY-MM-DD date`);
        }
    }

    return errors;
}
