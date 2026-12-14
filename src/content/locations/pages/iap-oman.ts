import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in Oman.
 *
 * Facts checked 2026-12-04 against:
 * - theiia.org: the same global IAP facts as iap-uae.ts (no degree or
 *   experience needed, photo ID, 90-day application window, 2-year programme,
 *   125 MCQs in 150 minutes, 600 on 250–750, 180-day registrations, 30-day
 *   retake wait, up to 8 attempts, Pearson VUE test centres only, Arabic
 *   among the languages and the Arabic 2025-syllabus switch on 28 Dec 2026,
 *   20 CPE hours a year from 2026, CIA Part 1 waiver for active holders,
 *   current and 2027 pricing, IAP syllabus V2.09.2024).
 * - IIA Oman chapter page (founded 2003, USD 60 dues) and IIA Oman / Protiviti
 *   "Oman Pulse of Internal Audit Survey 2022" (a third of in-house functions
 *   had 1–3 people), as cited in cia-oman.ts.
 * - FSA Circular No. 8 of 2024 (Global Internal Audit Standards, compliance by
 *   9 Jan 2025) and the Code of Corporate Governance for listed companies,
 *   as cited in cia-oman.ts.
 * - Personal income tax from 1 Jan 2028, RD 56/2025 (EY, KPMG), as cited in
 *   cia-oman.ts.
 * - Pearson VUE GCC VAT FAQ (Oman 5% VAT on test-takers in Oman).
 * - Friday–Saturday weekend; OMR peg 0.3845.
 * Salary: no recruiter publishes Oman entry-level audit pay bands, so the
 * table quotes no OMR figures (same approach as cia-oman.ts).
 * GPC claims come from content already on this site, as listed in iap-uae.ts.
 * No Gleim claim (Iap.tsx does not make one), no CIA imagery or CIA-only
 * figures, no Oman office and no Oman learners are claimed.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';
const IIA_OMAN_PULSE_2022 = 'https://www.theiia.org/globalassets/site/chapters/international/oman/iia-oman---pulse-survey-2022-fv.pdf';
// OMR figures use the peg of OMR 0.3845 per USD, rounded to the nearest rial.

const iapOman: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-oman',
    course: 'iap',
    country: 'Oman',
    countryCode: 'om',

    seo: {
        title: 'IAP Course in Oman | IAP Training, Fees in OMR & Exam Prep | GPC',
        description: 'IAP course in Oman for students, graduates and career changers: live online IAP training, IIA fees in OMR, eligibility, the CIA Part 1 waiver and Arabic exam guidance.',
        keywords: [
            'IAP course in Oman',
            'IAP training in Oman',
            'IAP certification course Oman',
            'IAP exam preparation Oman',
            'IAP training institute in Oman',
            'IAP certification fees in Oman',
            'Best IAP training provider in Oman',
            'IAP course fees in Oman',
            'IAP online training in Oman',
            'IAP certification cost in Oman',
            'Online IAP course Oman',
        ],
    },

    hero: {
        h1: '*IAP Course in Oman* to Start Your Internal Audit Career',
        intro: "Omani audit teams are small, so they hire juniors who can contribute from week one. Our IAP course in Oman helps students, graduates and career changers earn The IIA's entry-level credential first: weekend live classes online, recorded lessons and MCQ practice for the 125-question exam, which also counts as CIA Part 1 if you continue to the CIA later.",
        cta: 'Talk to an IAP Advisor',
    },

    whatIs: {
        heading: '*IAP Certification* Explained',
        paragraph: "The Internal Audit Practitioner (IAP) is The IIA's entry-level credential: one exam, identical to CIA Part 1, open to anyone without a degree or experience.",
    },

    fit: {
        heading: 'Is *IAP Course* Suitable for You in Oman',
        intro: 'IAP training in Oman is aimed at people at the very start of an audit career. It is likely to suit you if:',
        bullets: [
            'You are studying accounting, finance or business at a university or college in Oman and want internal audit on your CV before you graduate.',
            'You are a recent Omani graduate joining a bank, a listed company or a government-owned group and have been placed in audit, risk or compliance.',
            'You work in accounts or finance and are being pulled into controls work, from VAT reviews to preparing for personal income tax, which Oman introduces on 1 January 2028.',
            'You are a compliance or KYC officer at a bank or exchange house and want to move into internal audit, where the work is broader.',
            'You do not hold a university degree. An active IAP is the way The IIA admits you to the CIA programme without one.',
            "You have joined an audit team that is aligning with the Global Internal Audit Standards under the FSA's 2024 circular, and you want to learn them properly rather than piecemeal.",
            'It is probably not for you if you already hold a degree and the audit experience the CIA asks for. Apply for the CIA directly: the IAP exam is CIA Part 1, so you would sit it anyway.',
        ],
        cta: 'Ask If the IAP Is Right for Me',
    },

    eligibility: {
        heading: 'Course Eligibility for *IAP* in Oman',
        intro: 'Candidates in Oman follow The IIA\'s global rules: no degree and no experience, just valid government photo ID and an approved application.',
        table: {
            columns: ['If you are…', 'Can you apply?', 'What comes next'],
            rows: [
                ['A university or college student', 'Yes; student prices apply with at least 6 semester hours and approved documents', 'The IAP now, then the CIA once you have a degree and experience'],
                ['A fresh graduate without audit experience', 'Yes, with photo ID only', "CIA Parts 2 and 3, then 2 years of related experience to certify with a bachelor's degree"],
                ['Working without a degree', 'Yes, with photo ID only', 'An active IAP admits you to the CIA; certification then needs 5 years of experience'],
                ['In finance, compliance or risk and moving into audit', 'Yes, with photo ID only', 'Risk, compliance, external audit and internal control work count towards the CIA'],
                ['A graduate with 1–2 years of audit experience', 'Yes, though usually not needed', 'Apply for the CIA directly; Part 1 is the same exam'],
            ],
        },
        note: 'You have 90 days to finish the application and two years from approval to pass. From 2026, IAP holders earn 20 CPE hours a year to stay active, and only an active IAP waives CIA Part 1. IIA Oman chapter events are one local source of CPE.',
    },

    whyNotGeneric: {
        heading: 'Why an *IIA Credential* Opens More Doors Than a Short Course',
        paragraphs: [
            "Oman's rules now point to The IIA by name. In 2024 the Financial Services Authority asked internal audit functions and audit committees to comply with the Global Internal Audit Standards by January 2025. The IAP exam is built on those Standards, so it shows an employer you know the framework their audit committee is measured against. A certificate of attendance shows only that you were in the room.",
            "Small teams make that matter more. In the IIA Oman chapter's 2022 pulse survey, about a third of in-house audit functions had just one to three people. A manager with three staff cannot spend months teaching a junior what a charter, independence or the Three Lines Model means, and the IAP proves you already know.",
            'None of the effort is wasted. A short course ends when the course does, but the IAP is CIA Part 1, so if you continue you begin the CIA with one exam already behind you.',
        ],
    },

    accreditation: {
        heading: 'GPC and *The IIA*',
        paragraph: "Global Professional Certifications is an IIA India Authorized Learning Partner for the IAP and the CIA. Our IAP programme follows The IIA's current syllabus, the same as CIA Part 1, and runs on our LMS with recorded lessons, PPT notes, MCQs with no validity limit, mock tests and weekend live classes with a mentor, all online wherever you are in Oman.",
        whyItMatters: "Why it matters: a learning partner is expected to teach what The IIA actually examines. Because The IIA publishes the IAP syllabus, you can test any IAP training institute in Oman against it: ask which syllabus version it teaches and whether its questions cover all four sections in the right proportions.",
    },

    syllabus: {
        heading: 'Four Sections, *One Exam*: The IAP Syllabus',
        intro: "The exam follows The IIA's IAP syllabus (version 2.09.2024), aligned to the Global Internal Audit Standards and identical to CIA Part 1. An IAP certification course Oman candidates choose should teach this version. The percentage is each section's share of the exam:",
        parts: [
            {
                title: 'Section A · Foundations of Internal Auditing (35%)',
                bullets: [
                    'The purpose and mandate of internal auditing',
                    'What an internal audit charter must contain and who approves it',
                    'Assurance and advisory services and how they differ',
                    'Threats to independence and how they are managed',
                    "The IIA's Three Lines Model",
                ],
            },
            {
                title: 'Section B · Ethics and Professionalism (20%)',
                bullets: [
                    'Integrity and professional courage',
                    'Objectivity and disclosing conflicts of interest',
                    'The competencies an internal auditor needs',
                    'Due professional care and professional scepticism',
                    'Confidentiality and the proper use of information',
                ],
            },
            {
                title: 'Section C · Governance, Risk Management and Control (30%)',
                bullets: [
                    'Governance and the roles of the board and management',
                    'Culture, the control environment and compliance',
                    'Risk appetite and the risk management process',
                    'Preventive, detective and corrective controls',
                    'Control frameworks and control design',
                ],
            },
            {
                title: 'Section D · Fraud Risks (15%)',
                bullets: [
                    'The fraud triangle and common schemes',
                    'Red flags and fraud risk in audit planning',
                    'Controls that prevent and detect fraud',
                    'The internal auditor\'s role in investigations',
                ],
            },
        ],
        cta: 'Ask About the Next IAP Batch',
        sources: [{ label: 'The IIA, IAP syllabus (V2.09.2024)', url: 'https://www.theiia.org/globalassets/site/certifications/internal-audit-practitioner/iap-syllabus-final.pdf' }],
    },

    preparation: {
        heading: '*IAP Exam Preparation* Oman: Six Steps for First-Time Candidates',
        intro: 'For most people this is their first professional exam. The IAP exam preparation Oman candidates can keep up alongside work or study comes down to six steps:',
        points: [
            { title: 'Apply, then pick an exam date', text: 'You get 90 days to complete the application and two years to pass, and each registration lasts 180 days. Choose a Pearson VUE date first and plan backwards.' },
            { title: 'Work with the Omani weekend', text: 'Our online IAP course Oman learners join runs as weekend live classes. Saturday is your day off; if a session falls on a Sunday workday, watch the recording that evening.' },
            { title: 'Master the vocabulary early', text: 'Section A is 35% of the exam. Once mandate, charter, assurance, independence and objectivity are precise in your head, scenario questions become much easier.' },
            { title: 'Train at exam pace', text: '125 questions in 150 minutes is about 72 seconds each, with no penalty for wrong answers. Time every mock and never leave a question blank.' },
            { title: 'Use examples from Omani workplaces', text: 'Link each control or fraud scheme to something familiar: a VAT invoice, a supplier onboarding file, a bank KYC review. Exam scenarios read faster that way.' },
            { title: 'Decide on Arabic or English', text: 'The IAP is offered in Arabic. The IIA moves the Arabic CIA exams to the 2025 syllabus on 28 December 2026, so confirm the version for your date and study from matching material.' },
        ],
        cta: 'Plan My IAP Study Schedule',
    },

    salary: {
        heading: 'First Roles an *IAP Holder* Can Target in Oman',
        intro: 'The IAP is an entry credential, so the useful question is which first jobs it helps you compete for. The IIA Oman 2022 survey found most audit heads work in banking and financial institutions, followed by oil and gas and manufacturing:',
        table: {
            columns: ['Role', 'Where you will find it in Oman', 'How the IAP helps'],
            rows: [
                ['Internal Audit Trainee or Junior Internal Auditor', 'Banks, insurers, listed companies and government-owned groups', 'Shows you already know the Standards your team works to'],
                ['Audit Associate', 'Big 4 and regional audit firms in Muscat', 'Evidence of audit knowledge beyond your degree'],
                ['Compliance or KYC Officer', 'Banks, Islamic windows and exchange houses', 'Governance, control and fraud topics that carry over to audit'],
                ['Risk Analyst', 'Financial institutions and energy companies', 'A grounding in risk appetite, controls and the Three Lines Model'],
                ['Accountant moving into controls', 'In-house finance teams across sectors', 'A recognised step from processing transactions to testing them'],
            ],
        },
        note: 'We have not quoted OMR salary figures. As of December 2026 no major recruiter publishes Oman pay bands for entry-level audit roles, and crowd-sourced figures rest on small samples. Treat the IAP as what gets you shortlisted; pay moves most with experience and, later, the CIA.',
        sources: [{ label: 'IIA Oman and Protiviti, Oman Pulse of Internal Audit Survey 2022', url: IIA_OMAN_PULSE_2022 }],
    },

    examStructure: {
        heading: 'How the *IAP Exam* Is Set Up',
        intro: 'There is a single computer-based multiple-choice exam, the same one as CIA Part 1.',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '125 multiple-choice'],
                ['Time', '150 minutes'],
                ['Passing score', '600 on a scale of 250–750'],
                ['Delivery', 'Pearson VUE test centres only'],
                ['Languages', 'English, Arabic and 14 others'],
                ['Results', 'Within 3 weeks of the exam'],
                ['Retakes', 'After 30 days, with a new registration; up to 8 attempts in your programme window'],
                ['Programme window', '2 years from approval; each registration valid for 180 days'],
            ],
        },
        notes: [
            "The IIA's March 2026 candidate handbook describes delivery at Pearson VUE test centres only. Use the Pearson VUE locator for The IIA to see whether a Muscat seat is available on your dates; if not, plan to travel to a centre elsewhere in the Gulf.",
            'If you pass, your score report says so without a number. If you fail, it shows your score and the areas to work on.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/us/en/iia.html' },
        ],
    },

    cost: {
        heading: 'Your *IAP Certification Cost* in Oman, in Rials',
        intro: 'Oman pays The IIA\'s global USD prices. These are the IAP certification fees in Oman, converted at the pegged rate of OMR 0.3845 per dollar:',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ OMR 46)', 'USD 240 (≈ OMR 92)', 'USD 45 (≈ OMR 17)'],
                ['IAP exam', 'USD 310 (≈ OMR 119)', 'USD 445 (≈ OMR 171)', 'USD 165 (≈ OMR 63)'],
                ['Total', 'USD 430 (≈ OMR 165)', 'USD 685 (≈ OMR 263)', 'USD 210 (≈ OMR 81)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75 (≈ OMR 29)', 'USD 75 (≈ OMR 29)', 'USD 75 (≈ OMR 29)'],
                ['GPC IAP course fees in Oman', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA Oman chapter lists membership at USD 60 a year. Member prices save USD 255 on the IAP, so joining before you apply usually pays for itself.',
            'The IIA has published 2027 prices: the application becomes USD 145 for members and USD 195 for non-members, and the exam USD 355 and USD 475. Student prices stay at USD 45 and USD 165.',
            "Pearson VUE states that Oman's 5% VAT applies to test-takers sitting exams in Oman, so budget for it on top of these amounts.",
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'The IIA, Oman chapter', url: 'https://www.theiia.org/oman' },
            { label: 'Pearson VUE, GCC VAT FAQs', url: 'https://www.pearsonvue.com/us/en/legal/taxfaqs/gcc-vat.html' },
        ],
    },

    comparison: {
        heading: 'IAP, CIA or CISA: Where Should a *New Auditor in Oman* Start?',
        intro: 'Early in your career, the real question is which credential you can earn now and which you are working towards.',
        table: {
            columns: ['', 'IAP', 'CIA', 'CISA'],
            rows: [
                ['Issued by', 'The IIA', 'The IIA', 'ISACA'],
                ['What it shows', 'Foundational internal audit knowledge', 'Full internal audit competence, up to leading a function', 'IT audit, control and security skills'],
                ['Exams', '1 exam (CIA Part 1)', '3 parts, with Part 1 waived for active IAP holders', '1 exam'],
                ['To apply', 'Government photo ID', 'A degree, an active IAP or 5 years of experience', 'No entry requirement to sit the exam'],
                ['Experience to certify', 'None', '1–5 years, depending on education', '5 years in IS audit, control or security'],
                ['IIA exam fees, non-member', 'USD 685 in total', 'USD 1,515 in total (exam route)', 'Set by ISACA'],
                ['Early-career fit in Oman', 'Students, graduates and staff without a degree', 'The next step once you have audit experience', 'Later, if your work turns to systems and cyber'],
            ],
        },
        verdict: 'If you are studying, newly graduated or moving into audit from finance or compliance, start with the IAP: it is affordable, needs no experience and counts as CIA Part 1. Move on to the CIA once you have audit experience, and keep the CISA in mind if your work turns to technology.',
    },

    whyGpc: {
        heading: 'Why Start with *Global Professional Certifications*',
        points: [
            { title: 'IIA India Authorized Learning Partner', text: 'GPC is an IIA India Authorized Learning Partner for the IAP and the CIA, named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'Mentored by a practitioner', text: 'Arpit Garg (CA, CIA, CISA) has mentored 1,500+ professionals over 6+ years and teaches the reasoning behind each answer.' },
            { title: 'Live online, wherever you are', text: 'Our IAP online training in Oman runs as weekend live classes, so learners in Muscat, Sohar, Nizwa or Salalah join the same batch.' },
            { title: 'Lessons that do not expire', text: 'Recordings, PPT notes and MCQs stay on your LMS with no validity period, alongside mock tests and MCQ discussions.' },
            { title: 'Support until you pass', text: 'Doubt-resolution sessions and end-to-end support continue until you clear the IAP exam.' },
            { title: 'A route that continues to the CIA', text: 'When you are ready for CIA Parts 2 and 3, the same mentor teaches them, so you never restart with a new provider.' },
        ],
    },

    enquiry: {
        heading: 'Get IAP Batch Dates and Fees for *Oman*',
        paragraph: 'Tell us whether you are studying, newly graduated or already working, and an advisor will send the next batch dates, the IAP course fees in Oman and a study plan for your IAP training in Oman.',
    },

    testimonials: {
        heading: 'What Learners *Mentored by Arpit Garg* Say',
        paragraph: 'Professionals on The IIA certification path with GPC, from India, the Gulf and beyond.',
    },

    finalCta: {
        heading: 'Take Your First Step into *Internal Audit*',
        paragraph: 'Get the batch calendar, programme fee and a study plan that fits your job or studies in Oman. One call with an advisor tells you whether the IAP is the right start.',
        cta: 'Get My IAP Study Plan',
    },

    faqs: [
        {
            question: 'What is the total IAP certification cost in Oman?',
            answer: "The IIA's fees for the application and exam total USD 685 (≈ OMR 263) for non-members, USD 430 (≈ OMR 165) for members and USD 210 (≈ OMR 81) for approved students, plus 5% VAT on the exam booking. Add your training fee to get the full IAP certification cost in Oman.",
        },
        {
            question: 'What are the IAP certification fees in Oman for students?',
            answer: 'Students pay USD 45 to apply and USD 165 for the exam, if enrolled in at least 6 semester hours with documents approved by The IIA. These student IAP certification fees in Oman stay the same under the 2027 price list.',
        },
        {
            question: 'How much are the IAP course fees in Oman at GPC?',
            answer: 'Our advisors share the current IAP course fees in Oman together with what is included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button to ask.',
        },
        {
            question: 'Should I take the IAP or go straight to the CIA?',
            answer: 'If you have no degree or no audit experience yet, take the IAP. It is the same exam as CIA Part 1, so nothing is lost. If you already have a degree and audit experience, apply for the CIA directly.',
        },
        {
            question: 'Does the IAP waive CIA Part 1?',
            answer: 'Yes, as long as your IAP is active. You then sit only CIA Parts 2 and 3. Keep it active with 20 CPE hours a year, as the waiver does not apply to a lapsed IAP.',
        },
        {
            question: 'Can I take the IAP exam online from Oman?',
            answer: 'You can prepare online, but the exam is taken in person. The IIA delivers it at Pearson VUE test centres, so you study through IAP online training in Oman and sit the exam at a centre, in Muscat if a seat is available.',
        },
        {
            question: 'Can I sit the IAP exam in Arabic?',
            answer: 'Yes, Arabic is an IAP exam language. The IIA moves the Arabic CIA exams to the 2025 syllabus on 28 December 2026, so check the version for your exam date and use matching study material.',
        },
        {
            question: 'How long does it take to earn the IAP?',
            answer: 'The IIA gives you two years from approval, and each registration lasts 180 days. Steady IAP exam preparation Oman learners follow through an online IAP course Oman batch makes a single attempt realistic alongside work or study.',
        },
        {
            question: 'Is the IAP worth it for a career in Oman?',
            answer: 'For someone starting out, usually yes. Audit teams in Oman are small and work to the Global Internal Audit Standards the FSA has pointed them to. An IAP course in Oman proves you know those Standards and puts one CIA exam behind you.',
        },
        {
            question: 'How do I choose the best IAP training provider in Oman?',
            answer: "Whether you compare online providers or an IAP training institute in Oman, check IIA learning-partner status, teaching on the current syllabus, who leads the live classes, access to recordings and MCQs, and a clear split between IIA fees and the provider's fee. That tells you more than any 'best IAP training provider in Oman' label, and it applies to every IAP certification course Oman institutes advertise.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "IAP course in Oman from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in Oman",
        prerequisites: "None. The IIA asks for no degree and no work experience, only a valid government-issued photo ID and an approved application.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for Oman",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Muscat',
            },
        ],
    },
};

export default iapOman;
