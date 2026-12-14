import type { LocationPageContent } from '../types';

/*
 * CIA course in Bahrain.
 *
 * Facts checked 2026-12-03 against:
 * - theiia.org: CIA page (eligibility, exam lengths, 3-year window, 180-day
 *   registration, languages, Arabic 2025-syllabus switch on 28 Dec 2026),
 *   pricing page and 2027 pricing page, Certification Candidate Handbook
 *   (online testing discontinued 27 May 2025), exam development process PDF
 *   (passing score 600), IIA Bahrain Chapter page (member CIA savings).
 *   Syllabus weightings as verified for cia-uae.ts on 2026-12-02.
 * - CBB Rulebook Volume 1, HC module (July 2022 PDF on cbb.gov.bh), HC-9
 *   Internal Audit and the audit committee rules (IIA standards in the
 *   charter, staff to adhere to IIA standards, head of IA reporting to the
 *   audit committee, five-yearly third-party quality review sent to the CBB,
 *   reports to the CBB before prudential meetings, no outsourcing to the
 *   licensee's own external auditor).
 * - CBB Rulebook Volume 2, SG module (internal Shari'a audit function
 *   reporting to the Shari'a Supervisory Board).
 * - Corporate Governance Code (MOIC Decision 19 of 2018, amended 2022):
 *   audit committee requirement (Tamimi / Trowers summaries).
 * - VAT 10% from 1 Jan 2022 (KPMG Bahrain alert); DMTT from 1 Jan 2025
 *   (Decree-Law 11 of 2024, BDO / KPMG); proposed 10% CIT from 2027 is a
 *   draft law, so it is mentioned only as "proposed".
 * - NAO 23rd annual report (2025-2026): 95 tasks, 134 reports, ~1,052
 *   recommendations (News of Bahrain, 12 Nov 2026).
 * - Friday-Saturday weekend (bahrain.bh "About Bahrain").
 * - Tamkeen Tamakkan programme covers professional qualifications from
 *   recognised bodies; CIA listing and provider approval NOT confirmed, so
 *   the page only tells readers to check with Tamkeen.
 * - Salary: Robert Walters Middle East Salary Survey 2026. It publishes UAE
 *   tables and states that Bahrain ranges are "closely comparable to those
 *   in the UAE"; no recruiter guide found with separate Bahrain internal
 *   audit tables (Cooper Fitch, Hays GCC 2025, Michael Page checked).
 *   BHD = AED x (0.376 / 3.6725). Figures are basic salary, excluding
 *   benefits and bonuses.
 * GPC claims (IIA India Authorized Learning Partner, Gleim, 1000+ MCQs,
 * weekend live classes with recordings, Arpit Garg CA CIA CISA, 6+ years,
 * 1,500+ professionals, Grant Thornton Bahrain testimonial) come from content
 * already published on this site. No Bahrain office or classroom is claimed.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const RW_2026 = 'https://www.robertwalters.ae/content/dam/robert-walters-redesign/country/middle-east/files/reports---e-guides-2026/Robert%20Walters%20Middle%20East%20Salary%20Survey%202026.pdf';

const ciaBahrain: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-bahrain',
    course: 'cia',
    country: 'Bahrain',
    countryCode: 'bh',

    seo: {
        title: 'CIA Course in Bahrain | CIA Training, Fees in BHD & Exam Prep | GPC',
        description: 'CIA course in Bahrain for bank, Islamic finance and corporate auditors: live online CIA training, Gleim 2025 syllabus, IIA fees in BHD, CBB context and exam guidance.',
        keywords: [
            'CIA course in Bahrain',
            'CIA training in Bahrain',
            'CIA certification course Bahrain',
            'CIA exam preparation Bahrain',
            'CIA training institute in Bahrain',
            'CIA certification fees in Bahrain',
            'Best CIA training provider in Bahrain',
            'CIA course fees in Bahrain',
            'CIA online training in Bahrain',
            'CIA certification cost in Bahrain',
            'Online CIA course Bahrain',
        ],
    },

    hero: {
        h1: 'Live Online *CIA Course in Bahrain* for Regulated Audit Teams',
        intro: "Bahrain's bank rulebook names The IIA's standards outright, while VAT, top-up tax and Shari'a audit keep widening the audit plan. Our CIA course in Bahrain is taught live online by a CA, CIA, CISA mentor, uses Gleim material on the 2025 syllabus and records every class, so a busy Manama audit calendar never costs you a lesson or a week of progress.",
        cta: 'Speak to a CIA Advisor',
    },

    whatIs: {
        heading: '*CIA certification*: What to know',
        paragraph: 'Awarded by The IIA, the Certified Internal Auditor (CIA) credential shows, through three proctored exams, that you can plan, perform and lead internal audit work.',
    },

    fit: {
        heading: 'Are *CIA Certifications* for You?',
        intro: 'CIA training in Bahrain is a serious commitment of evenings and weekends. It earns its keep fastest if one of these describes you:',
        bullets: [
            "You audit at a CBB-licensed bank, where the rulebook expects internal audit to work to The IIA's standards and report directly to the audit committee.",
            "You sit in an Islamic bank's internal audit or internal Shari'a audit team and want a mainstream audit credential to sit beside your AAOIFI knowledge.",
            'You are an external auditor in Manama planning a move in-house and want a qualification that audit committees read as internal audit, not accounting.',
            'You handle finance, tax or compliance at a company covered by the Corporate Governance Code, and you are being asked for assurance on VAT, top-up tax or other controls.',
            'You work in a ministry or state-owned company whose work is reviewed by the National Audit Office, which issued around 1,052 recommendations in its latest annual report.',
            'You already hold ACCA, CA or CPA and want proof of internal audit specialism. ACCA members have the education and experience requirements waived.',
            'Hold off if you are a fresh graduate with no audit experience yet. Start with the IAP, which waives CIA Part 1 later.',
        ],
        cta: 'See Whether the CIA Fits My Career',
    },

    eligibility: {
        heading: '*CIA Eligibility* Requirements in the Bahrain',
        intro: 'Bahrain has no separate entry rules: The IIA applies one global standard built on your degree, audit experience or professional qualification.',
        table: {
            columns: ['If you are…', 'What The IIA asks for', 'Exams you sit'],
            rows: [
                ["A graduate with a master's degree", '1 year of internal audit or related work', 'Parts 1, 2 and 3'],
                ["A graduate with a bachelor's degree", '2 years of internal audit or related work', 'Parts 1, 2 and 3'],
                ['An active IAP holder', "5 years' experience, reduced to 2 with a bachelor's or 1 with a master's", 'Parts 2 and 3 (Part 1 waived)'],
                ['A student or someone without a degree', 'Pass the IAP within 2 years of applying', 'IAP first, then the CIA'],
                ['An ACCA member', 'Education and experience waived, subject to verification', 'Parts 1, 2 and 3'],
                ['An active US CPA licence holder', 'Education waived; experience still required', 'Parts 1, 2 and 3'],
                ['A qualified CPA/CA or CISA holder', 'Meet the Challenge Exam criteria', 'One CIA Challenge Exam'],
            ],
        },
        note: 'You may sit the exams before finishing the experience requirement, as long as every part is passed within 3 years of acceptance. Experience in risk management, compliance, quality assurance, external audit or internal control counts alongside internal audit.',
    },

    whyNotGeneric: {
        heading: 'Benefits of *CIA* over Any Generic Audit Course',
        paragraphs: [
            "Few regulators are as specific as the Central Bank of Bahrain. Its High-Level Controls module for bank licensees says the internal audit charter must commit to The IIA's international standard, and that internal audit staff must adhere to it. A two-day workshop does not test you on those standards. The CIA does.",
            'The same module asks audit committees to commission a third-party review of internal audit every five years and send the results to the CBB. Those reviews judge the function against IIA standards, which is exactly what CIA Part 3 covers: running the function, building the plan and assuring its quality.',
            "Islamic banks add a second layer: the CBB's Shari'a governance rules require an internal Shari'a audit function reporting to the Shari'a Supervisory Board. The CIA gives you the audit methodology that sits underneath that work.",
            'And if your career later takes you to Riyadh, Dubai or a group head office abroad, the CIA goes with you. It is recognised wherever The IIA operates.',
        ],
    },

    accreditation: {
        heading: 'Our Link with *The IIA* and Gleim',
        paragraph: 'GPC is an IIA India Authorized Learning Partner, a status presented to our mentor by the CEO of IIA India. Every CIA batch is taught from Gleim CIA Review on the 2025 syllabus, and your mentor adds Bahraini context, from CBB rulebook duties to Shari\'a audit and VAT controls, so the theory connects to the internal audits you actually run in Manama and beyond.',
        whyItMatters: 'Why it matters: The IIA writes the exam, and the 2025 syllabus changed both the content and the weightings. Partner status and Gleim\'s updated question bank are the quickest checks that a programme teaches what is tested today. Ask any CIA training institute in Bahrain the same two questions before you pay: which syllabus, and which question bank?',
    },

    syllabus: {
        heading: '*CIA Syllabus*, Part by Part',
        intro: 'The English exam has followed the syllabus built on the Global Internal Audit Standards since 28 May 2025, and the Arabic exam moves to it on 28 December 2026. Any CIA certification course Bahrain candidates join should teach this version. Percentages show each domain\'s share of the exam:',
        parts: [
            {
                title: 'Part 1: Internal Audit Fundamentals',
                bullets: [
                    'Foundations of Internal Auditing (35%)',
                    'Ethics and Professionalism (20%)',
                    'Governance, Risk Management and Control (30%)',
                    'Fraud Risks (15%)',
                ],
            },
            {
                title: 'Part 2: Internal Audit Engagement',
                bullets: [
                    'Engagement Planning (50%)',
                    'Information Gathering, Analysis and Evaluation (40%)',
                    'Engagement Supervision and Communication (10%)',
                ],
            },
            {
                title: 'Part 3: Internal Audit Function',
                bullets: [
                    'Internal Audit Operations (25%)',
                    'Internal Audit Plan (15%)',
                    'Quality of the Internal Audit Function (15%)',
                    'Engagement Results and Monitoring (45%)',
                ],
            },
        ],
        cta: 'Reserve a Seat in the Next Batch',
        sources: [{ label: 'The IIA, CIA exam syllabus (2025)', url: 'https://www.theiia.org/cia2025' }],
    },

    preparation: {
        heading: '*CIA Exam Preparation* in Bahrain: A Six-Step Plan',
        intro: 'Most candidates here study around audit committee cycles, regulator deadlines and family weekends. CIA exam preparation Bahrain professionals can actually sustain looks like this:',
        points: [
            { title: 'Plan around your reporting cycle', text: 'Bank audit teams send their reports to the CBB ahead of prudential meetings, and quarter-ends are heavy everywhere. Book exams in quieter months; each registration lasts 180 days.' },
            { title: 'Pick your exam language first', text: 'The CIA is offered in Arabic as well as English. With the Arabic exam moving to the 2025 syllabus on 28 December 2026, make sure your books match the version you will sit.' },
            { title: 'Use the Friday–Saturday weekend well', text: 'Our online CIA course Bahrain learners join runs live at weekends with every session recorded. Ask an advisor how batch timings fall in Bahrain time; anything that clashes with work is in the recordings.' },
            { title: 'Turn regulations into practice cases', text: "Link topics to rules you already know: the HC module's audit committee duties for governance questions, the five-yearly quality review for Part 3, VAT controls for fraud and control risks." },
            { title: 'Drill under real timing', text: 'Part 1 gives you 150 minutes for 125 questions; Parts 2 and 3 give 120 minutes for 100. Work through timed sets from our 1000+ MCQs and explain every wrong answer to yourself.' },
            { title: 'Lock in a test-centre date early', text: 'Since May 2025 the CIA is taken only at Pearson VUE test centres. Check the Pearson VUE locator for current IIA availability in Bahrain before you fix your study calendar.' },
        ],
        cta: 'Plan My CIA Timeline with an Advisor',
    },

    salary: {
        heading: 'What Internal Audit Roles Pay: *Salary Benchmark* for Bahrain Professionals',
        intro: "Robert Walters' Middle East Salary Survey 2026 publishes UAE tables and says salary ranges in Bahrain are closely comparable. Converted to BHD per month, the internal audit ladder looks like this:",
        table: {
            columns: ['Role', 'Sector', 'Survey range (AED/month)', 'Approx. BHD/month'],
            rows: [
                ['Internal Auditor', 'Accounting & finance (commerce)', '18,000 – 25,000', '1,840 – 2,560'],
                ['Internal Auditor', 'Banking & financial services', '30,000 – 50,000', '3,070 – 5,120'],
                ['Internal Audit Manager', 'Accounting & finance (commerce)', '30,000 – 45,000', '3,070 – 4,610'],
                ['Head of Internal Audit', 'Accounting & finance (commerce)', '60,000 – 85,000', '6,140 – 8,700'],
                ['Senior Compliance Officer', 'Banking & financial services', '35,000 – 55,000', '3,580 – 5,630'],
                ['Head of Operational Risk', 'Banking & financial services', '50,000 – 70,000', '5,120 – 7,170'],
            ],
        },
        note: 'Figures are basic monthly salaries, excluding benefits and bonuses. Robert Walters does not publish separate Bahrain tables, so treat the BHD column as a regional benchmark rather than a Bahrain quote, and check offers against your sector. The survey does not isolate a CIA premium.',
        sources: [{ label: 'Robert Walters, Middle East Salary Survey 2026', url: RW_2026 }],
    },

    examStructure: {
        heading: 'How the *CIA Exams* Are Set Up',
        intro: 'Each part is a computer-based multiple-choice exam, taken in person, and you choose the order.',
        table: {
            columns: ['Exam', 'Questions', 'Duration', 'Pass mark'],
            rows: [
                ['Part 1: Internal Audit Fundamentals', '125', '150 minutes', 'Scaled score of 600 (scale 250–750)'],
                ['Part 2: Internal Audit Engagement', '100', '120 minutes', 'Scaled score of 600 (scale 250–750)'],
                ['Part 3: Internal Audit Function', '100', '120 minutes', 'Scaled score of 600 (scale 250–750)'],
            ],
        },
        notes: [
            'Your programme stays open for 3 years from acceptance. Each exam registration is valid for 180 days or until the programme expires, whichever comes first.',
            'The IIA ended online proctoring in May 2025, so every part is sat at a Pearson VUE test centre. Use the locator to confirm current IIA availability in Bahrain.',
            'The exam is available in Arabic and English, among other languages.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'The IIA, Certification Candidate Handbook', url: 'https://www.theiia.org/en/certifications/new-to-certification/certification-candidate-handbook/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*CIA Certification Cost* in Bahrain, Converted to BHD',
        intro: "The IIA has no Bahrain price list, so you pay its standard USD fees. Here are the CIA certification fees in Bahrain at the dinar's fixed peg of BHD 0.376 per US dollar:",
        table: {
            columns: ['Item', 'IIA member', 'Non-member'],
            rows: [
                ['CIA application', 'USD 120 (≈ BHD 45)', 'USD 240 (≈ BHD 90)'],
                ['Part 1 exam', 'USD 310 (≈ BHD 117)', 'USD 445 (≈ BHD 167)'],
                ['Part 2 exam', 'USD 280 (≈ BHD 105)', 'USD 415 (≈ BHD 156)'],
                ['Part 3 exam', 'USD 280 (≈ BHD 105)', 'USD 415 (≈ BHD 156)'],
                ['Three-part route in total', 'USD 990 (≈ BHD 372)', 'USD 1,515 (≈ BHD 570)'],
                ['CIA Challenge Exam route (application + exam)', 'USD 995 (≈ BHD 374)', 'USD 1,625 (≈ BHD 611)'],
                ['Pearson VUE reschedule or cancellation', 'USD 75 (≈ BHD 28)', 'USD 75 (≈ BHD 28)'],
                ['GPC CIA course fees in Bahrain', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: the three-part route rises to USD 1,150 (≈ BHD 432) for members and USD 1,540 (≈ BHD 579) for non-members. Check which price applies on your registration date.',
            'Bahrain charges VAT at 10%, and The IIA says applicable taxes may be collected under local law, so your checkout total can be higher than the list price.',
            "The IIA's Bahrain Chapter advertises up to USD 450 in CIA savings for members. Compare the membership fee with what you would save before registering.",
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'The IIA, Bahrain Chapter', url: 'https://www.theiia.org/en/chapters/international/bahrain/' },
        ],
    },

    comparison: {
        heading: 'CIA, CISA or IAP: Choosing a Path in *Bahrain*',
        intro: 'Each credential answers a different question about where you want your audit career to go.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it proves', 'You can run internal audit across the whole organisation', 'You can audit IT systems, controls and security', 'You understand internal audit fundamentals'],
                ['Exam format', '3 parts, or 1 Challenge Exam for CA/CPA and CISA holders', '1 exam', '1 exam'],
                ['Experience needed', '1–2 years, depending on your degree', '5 years in IS audit, control or security (some waivers)', 'None'],
                ['Typical next role', 'Audit manager, head of internal audit', 'IT audit manager, technology risk lead', 'Junior internal auditor'],
                ['Where it fits in Bahrain', 'Bank, insurer, Islamic bank and listed-company audit functions', 'Fintechs, payment firms and technology-heavy audits', 'Graduates entering audit who want Part 1 of the CIA waived later'],
            ],
        },
        verdict: 'Aiming to lead an audit function at a bank or listed company? Take the CIA first. If most of your findings involve systems access, cyber or data, the CISA is the stronger match, and plenty of senior auditors end up holding both. New to audit altogether? The IAP is the low-risk first step that still counts toward the CIA.',
    },

    whyGpc: {
        heading: 'Why Bahrain Auditors Choose *GPC*',
        points: [
            { title: 'A practitioner at the front of the class', text: 'Arpit Garg (CA, CIA, CISA) leads the live sessions, drawing on 6+ years of mentoring and 1,500+ professionals mentored.' },
            { title: 'Gleim content and 1000+ MCQs', text: 'Study material and question practice aligned to the 2025 syllabus come with the programme, not as an extra.' },
            { title: 'Recordings for the busy weeks', text: 'Our CIA online training in Bahrain pairs weekend live classes with recordings and LMS access, so an audit committee week does not set you back.' },
            { title: 'Examples from regulated audits', text: 'Concepts are explained through governance, fraud and control cases from real audit work, not textbook definitions alone.' },
            { title: 'Learners from Bahrain already', text: 'An auditor at Grant Thornton Bahrain is among the Gulf professionals who have prepared with us; read her words below.' },
            { title: 'Straight answers before you enrol', text: 'We explain eligibility, IIA fees in BHD and exam booking up front, so you know the full picture before paying.' },
        ],
    },

    enquiry: {
        heading: 'Ask About the Next *CIA Batch*',
        paragraph: 'Tell us your role, experience and preferred exam language, and we will send the next batch dates, the programme fee and a study plan for your CIA training in Bahrain.',
    },

    testimonials: {
        heading: 'Learners Who Prepared with *GPC*',
        paragraph: 'Including an auditor from Grant Thornton Bahrain.',
    },

    finalCta: {
        heading: 'Plan Your *CIA* Around Bahrain Working Life',
        paragraph: 'Share your experience and exam language, and we will map a CIA course in Bahrain plan around your Friday–Saturday weekend, with current batch dates and programme fees.',
        cta: 'Build My CIA Plan',
    },

    faqs: [
        {
            question: 'Does the Central Bank of Bahrain require internal auditors to hold the CIA?',
            answer: "The CBB's High-Level Controls module does not name the CIA as mandatory. It does require bank internal audit staff to adhere to The IIA's standards and the head of internal audit to arrange ongoing training, which is why the CIA is the natural fit for CBB-regulated audit teams.",
        },
        {
            question: 'What is the total CIA certification cost in Bahrain?',
            answer: 'On the three-part route, IIA fees come to about BHD 570 for non-members and BHD 372 for members, before any taxes. Add your training programme to get the full CIA certification cost in Bahrain, and note that IIA prices rise in 2027.',
        },
        {
            question: 'Is VAT added to the CIA certification fees in Bahrain?',
            answer: 'Possibly. Bahrain applies VAT at 10%, and The IIA states that applicable taxes may be collected under local law. Check the total at checkout, since the CIA certification fees in Bahrain listed above are pre-tax USD prices converted at the peg.',
        },
        {
            question: 'What are the CIA course fees in Bahrain at GPC?',
            answer: 'The fee depends on the batch and on which parts you need, so our advisors quote current CIA course fees in Bahrain along with what is included: live classes, recordings, Gleim material and mentor support. Use the Get Started button to request it.',
        },
        {
            question: 'Can I take the CIA exam online from home in Bahrain?',
            answer: 'No. The IIA ended online proctoring in May 2025, so each part is sat at a Pearson VUE test centre. CIA online training in Bahrain is fine for preparation; only the exams must be taken in person.',
        },
        {
            question: 'Is there an online CIA course Bahrain-based auditors can fit around work?',
            answer: 'Yes. GPC runs live classes at weekends and records every session. Bahrain\'s weekend is Friday–Saturday, so ask our advisors how the timings fall in Bahrain time; anything you miss is in the recordings. For CIA exam preparation Bahrain professionals can sustain alongside work, follow the six-step plan on this page.',
        },
        {
            question: 'Can Bahraini nationals get Tamkeen support for the CIA?',
            answer: "Tamkeen runs programmes that can support recognised professional qualifications for Bahrainis, but eligibility, covered certificates and approved providers are set by Tamkeen and change over time. Check Tamkeen's current rules before you register or pay; this page does not imply any Tamkeen approval.",
        },
        {
            question: 'Should I choose the CIA or the CISA in Bahrain?',
            answer: 'Choose the CIA if you want to lead audit across a whole bank or company; choose the CISA if your work centres on IT systems and cyber controls. CISA holders can also reach the CIA through the shorter Challenge Exam.',
        },
        {
            question: 'How do I find the best CIA training provider in Bahrain?',
            answer: "Whether you compare an online programme or a CIA training institute in Bahrain with a classroom, check five things: IIA learning-partner status, 2025-syllabus material, who teaches live, support between classes, and a clear split between IIA fees and the provider's fee. That tells you more than any 'best CIA training provider in Bahrain' label.",
        },
        {
            question: 'Can I take the CIA in Arabic, and how long does it take?',
            answer: 'Yes, the CIA is offered in Arabic, moving to the 2025 syllabus on 28 December 2026. You have 3 years from acceptance to pass all parts. Any CIA certification course Bahrain candidates choose should match the language and syllabus version they will sit.',
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "CIA course in Bahrain from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Bahrain",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Bahrain",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Bahrain',
            },
        ],
    },
};

export default ciaBahrain;
