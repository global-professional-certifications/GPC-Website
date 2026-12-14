import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in Saudi Arabia.
 *
 * Facts checked 2026-12-04. Course facts reuse the sources checked for
 * iap-uae.ts (theiia.org IAP page, IAP syllabus V2.09.2024, IAP Guidebook,
 * Certification Candidate Handbook March 2026, scoring page, pricing and 2027
 * pricing pages): no degree or experience needed, 90 days to complete the
 * application, 2-year window, 125 MCQs in 150 minutes, 600 on 250–750,
 * Pearson VUE test centres only, Arabic among exam languages, 30-day retake
 * wait, up to 8 attempts, 180-day registrations, 20 CPE a year from 2026,
 * CIA Part 1 waiver for active holders, Arabic CIA exams on the 2025
 * syllabus from 28 Dec 2026.
 * Country facts reuse those checked for cia-saudi-arabia.ts:
 *  - CMA Corporate Governance Regulations Arts. 73–75 (internal audit unit,
 *    plan and report) mandatory from 1 Jan 2024.
 *  - SAMA governance principles (internal audit accountable to the board and
 *    audit committee).
 *  - Unified Regulation for Internal Audit Units in Government Agencies
 *    (Council of Ministers Resolution 129, 1428H); General Court of Audit.
 *  - Arab News, 14 May 2026: IIA's first regional HQ outside the US, in
 *    Riyadh; Riyadh Daily, 14 Jul 2025: Saudi Authority of Internal Auditors
 *    to host the 2027 IIA International Conference; Saudipedia: SAIA
 *    membership includes IIA membership.
 *  - ZATCA: Wave 25 e-invoicing integration by 1 Feb 2027; 15% VAT.
 *  - Friday–Saturday weekend; SAR pegged at 3.75.
 *  - Hays Saudi Arabia Salary Guide 2026 (Q4 2025 figures). Hays lists no
 *    junior internal auditor role.
 * GPC claims come from content already on this site (IIA India Authorized
 * Learning Partner for CIA and IAP, Arpit Garg CA CIA CISA, 1,500+ mentored,
 * 6+ years, weekend live classes with recordings, LMS with no validity
 * period, mock tests, support until learners clear, Shining Star award,
 * 200+ CIAs in 18 months). No Gleim claim for the IAP, no Saudi office, no
 * Saudisation figures (not verified), no named learners.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';
const HAYS_KSA_2026 = 'https://www.hays.ae/documents/d/hays-salary-guide-ae/hays-saudi-arabia-salary-guide-2026';

const iapSaudiArabia: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-saudi-arabia',
    course: 'iap',
    country: 'Saudi Arabia',
    countryCode: 'sa',

    seo: {
        title: 'IAP Course in Saudi Arabia | IAP Training, Fees in SAR | GPC',
        description: 'IAP course in Saudi Arabia for students, graduates and career changers: live online IAP training, IIA fees in SAR, the Arabic exam option, eligibility and the CIA Part 1 waiver.',
        keywords: [
            'IAP course in Saudi Arabia',
            'IAP training in Saudi Arabia',
            'IAP certification course Saudi Arabia',
            'IAP exam preparation Saudi Arabia',
            'IAP training institute in Saudi Arabia',
            'IAP certification fees in Saudi Arabia',
            'Best IAP training provider in Saudi Arabia',
            'IAP course fees in Saudi Arabia',
            'IAP online training in Saudi Arabia',
            'IAP certification cost in Saudi Arabia',
            'Online IAP course Saudi Arabia',
        ],
    },

    hero: {
        h1: '*IAP Course in Saudi Arabia* to Launch Your Audit Career',
        intro: 'Listed companies, banks and ministries in the Kingdom all need internal audit units, and each one hires juniors. Our IAP course in Saudi Arabia helps students and career changers earn The IIA’s entry credential through weekend live classes, recordings and MCQ practice, so you can pass in English or Arabic and enter interviews with CIA Part 1 already done.',
        cta: 'Speak to an IAP Advisor',
    },

    whatIs: {
        heading: 'Overview of the *IAP certification*',
        paragraph: "The Internal Audit Practitioner (IAP) is The IIA's entry-level designation: pass one exam, identical to CIA Part 1, with no degree or experience needed.",
    },

    fit: {
        heading: 'Is *IAP Course* Right for You in the Saudi Arabia?',
        intro: 'IAP training in Saudi Arabia makes most sense at the very start of an audit career. It is a good fit if:',
        bullets: [
            'You are studying accounting, finance or business at a Saudi university and want an audit credential on your CV before graduation.',
            'You have joined a graduate or trainee programme at a bank, listed company or audit firm and been placed in internal audit, risk or compliance.',
            'You work in accounts, Zakat or VAT and keep being asked to help with control testing as ZATCA’s e-invoicing rollout reaches smaller taxpayers.',
            'You are a compliance or KYC officer who wants to move into internal audit, where the scope is wider and the path leads to audit manager and beyond.',
            'You have no university degree: an active IAP is how The IIA admits you to the CIA programme without one.',
            'You prefer to sit the exam in Arabic. The IAP is offered in Arabic, so you can learn the standards in English and test in the language you think in.',
            'Skip it if you already have a degree plus the audit experience the CIA asks for: go straight to the CIA, because the IAP exam is CIA Part 1 anyway.',
        ],
        cta: 'See If the IAP Suits Me',
    },

    eligibility: {
        heading: 'Can You Apply for the *IAP Certification* in Saudi Arabia?',
        intro: 'The IIA sets no degree or experience requirement. Saudi applicants need a valid government-issued photo ID and an approved application.',
        table: {
            columns: ['Your situation', 'IAP eligibility', 'What comes next'],
            rows: [
                ['University student in any field', 'Yes; student pricing if you study 6+ semester hours and The IIA approves your documents', 'The CIA later, with Part 1 already passed'],
                ['Graduate with no audit experience', 'Yes, with photo ID', 'CIA Parts 2 and 3; 2 years of related experience to certify with a bachelor’s degree'],
                ['Working without a degree', 'Yes, with photo ID', 'An active IAP admits you to the CIA programme; certification then needs 5 years of experience'],
                ['Accountant, compliance or risk officer', 'Yes, with photo ID', 'Risk, compliance, external audit and control work count towards CIA experience'],
                ['Degree plus 1–2 years in audit', 'Yes, though usually not needed', 'Apply for the CIA directly; Part 1 is the same exam'],
            ],
        },
        note: 'You have 90 days to complete the application and two years from approval to pass. From 2026, IAP holders earn 20 CPE hours a year to stay active, and only an active IAP waives CIA Part 1.',
    },

    whyNotGeneric: {
        heading: 'Difference Between *IAP Course* vs Any Generic Course',
        paragraphs: [
            'Saudi audit teams are under more scrutiny than before. The CMA made the internal audit unit, plan and report mandatory for listed companies in 2024, SAMA holds bank audit functions accountable to the board and audit committee, and government agencies run internal audit units under a unified regulation. These teams want juniors who already know charters, independence and the Three Lines Model.',
            'A short course certificate shows you attended. The IAP shows you passed a proctored, 125-question IIA exam on the Global Internal Audit Standards, ethics, risk, control and fraud, and holders can opt in to The IIA Certification Registry so employers can check.',
            'The IIA is also investing in the Kingdom: it agreed in May 2026 to open its first regional headquarters outside the US in Riyadh. And nothing you learn is wasted, because the IAP counts as CIA Part 1 if you go further.',
        ],
    },

    accreditation: {
        heading: 'Our Link to *The IIA*',
        paragraph: 'GPC is an IIA India Authorized Learning Partner for the IAP and the CIA. Our IAP programme follows The IIA’s current IAP syllabus, the same content as CIA Part 1, and Saudi learners study online on our LMS with recorded lessons, PPT notes and MCQs that never expire, plus mock tests, MCQ discussions and live weekend classes with an experienced mentor.',
        whyItMatters: 'Why it matters: an authorised learning partner is expected to teach what The IIA actually examines. Because the syllabus is public, you can test any IAP training institute in Saudi Arabia against it: ask which version they teach and whether their questions cover all four sections in proportion.',
    },

    syllabus: {
        heading: 'Inside the *IAP Syllabus*',
        intro: 'The exam follows the IAP syllabus (version 2.09.2024), aligned to the Global Internal Audit Standards and identical to CIA Part 1, so any IAP certification course Saudi Arabia candidates join should teach it. Percentages are each section’s share of the exam:',
        parts: [
            {
                title: 'Section A: Foundations of Internal Auditing (35%)',
                bullets: [
                    'The purpose of internal auditing and its mandate',
                    'What the internal audit charter must cover, and board approval',
                    'Assurance and advisory services and how they differ',
                    'Threats to independence and how to manage them',
                    'The Three Lines Model and safeguards for first- and second-line work',
                ],
            },
            {
                title: 'Section B: Ethics and Professionalism (20%)',
                bullets: [
                    'Integrity and professional courage',
                    'Objectivity, conflicts of interest and disclosing impairments',
                    'The competencies internal auditors need',
                    'Due professional care and professional scepticism',
                    'Confidentiality and responsible use of information',
                ],
            },
            {
                title: 'Section C: Governance, Risk Management and Control (30%)',
                bullets: [
                    'Governance and the roles of the board and management',
                    'Culture, the control environment and compliance issues',
                    'Risk types, risk appetite and the risk management process',
                    'Preventive, detective and corrective controls',
                    'Internal control frameworks and control design',
                ],
            },
            {
                title: 'Section D: Fraud Risks (15%)',
                bullets: [
                    'The fraud triangle and common schemes',
                    'Fraud red flags in engagement planning',
                    'Controls that prevent and detect fraud, from segregation of duties to hotlines',
                    'The internal auditor’s role in investigations',
                ],
            },
        ],
        cta: 'Reserve a Seat in the Next IAP Batch',
        sources: [{ label: 'The IIA, IAP syllabus (V2.09.2024)', url: 'https://www.theiia.org/globalassets/site/certifications/internal-audit-practitioner/iap-syllabus-final.pdf' }],
    },

    preparation: {
        heading: '*IAP Exam Preparation* Saudi Arabia: Six Practical Steps',
        intro: 'For most candidates the IAP is a first professional exam. Effective IAP exam preparation Saudi Arabia students and new professionals can manage comes down to six habits:',
        points: [
            { title: 'Choose your exam language now', text: 'Arabic CIA exams move to the 2025 syllabus on 28 December 2026. Decide between English and Arabic before buying material, and check that it matches the version you will sit.' },
            { title: 'Register, then book Pearson VUE', text: 'Each registration lasts 180 days. Book your test-centre date early and plan weekly targets backwards from it, keeping clear of university exams or year-end close.' },
            { title: 'Master the terms first', text: 'Section A alone is 35% of the exam. Get charter, mandate, assurance, advisory, independence and objectivity exactly right, and the scenarios become far easier.' },
            { title: 'Fit study to Friday and Saturday', text: 'Our online IAP course Saudi Arabia learners join runs as weekend live classes with recordings. Use the Friday–Saturday weekend for lessons and weekday evenings for short MCQ sets.' },
            { title: 'Train at exam speed', text: '125 questions in 150 minutes is about 72 seconds each, with no penalty for wrong answers. Time every mock test so the pace feels normal on the day.' },
            { title: 'Picture a Saudi workplace', text: 'Link each control or fraud scheme to something local: a VAT invoice check, a Zakat adjustment, a supplier onboarding file. Exam scenarios read faster when you have seen them.' },
        ],
        cta: 'Plan My IAP Preparation',
    },

    salary: {
        heading: 'Where an *IAP* Can Take You in Saudi Arabia',
        intro: 'The IAP opens the door to a first audit or finance role; experience and later the CIA move you up. The Hays Saudi Arabia Salary Guide 2026 shows this ladder in monthly packages:',
        table: {
            columns: ['Role', 'Hays sector table', 'Monthly range (SAR)', 'Most common (SAR)'],
            rows: [
                ['Accountant', 'Accountancy & finance', '10,000 – 20,000', '15,000'],
                ['Senior Accountant', 'Accountancy & finance', '20,000 – 28,000', '25,000'],
                ['Finance Manager', 'Accountancy & finance', '25,000 – 40,000', '30,000'],
                ['Audit Manager', 'Accountancy & finance', '30,000 – 45,000', '40,000'],
                ['Head of Internal Audit', 'Accountancy & finance', '50,000 – 75,000', '60,000'],
            ],
        },
        note: 'Figures are total fixed monthly packages in SAR as of Q4 2025, excluding bonuses. Hays lists no junior internal auditor role and no IAP premium: treat the IAP as what gets you shortlisted at the start, and the upper rows as where audit experience and the CIA lead.',
        sources: [{ label: 'Hays, Saudi Arabia Salary Guide 2026', url: HAYS_KSA_2026 }],
    },

    examStructure: {
        heading: 'How the *IAP Exam* Is Set Up',
        intro: 'One computer-based multiple-choice exam, the same as CIA Part 1:',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '125 multiple-choice'],
                ['Time', '150 minutes'],
                ['Passing score', '600 on a scale of 250–750'],
                ['Delivery', 'Pearson VUE test centres only'],
                ['Languages', 'Arabic, English and 14 other languages'],
                ['Results', 'Within 3 weeks of the exam'],
                ['Retakes', 'After 30 days with a new registration; up to 8 attempts in your window'],
                ['Time limits', '2 years from approval; each registration valid for 180 days'],
            ],
        },
        notes: [
            'IIA exams are not available online, so plan to sit in person. Pearson VUE has authorised centres in Riyadh; use its locator to confirm which Saudi centres currently offer IIA exams.',
            'A pass report says you passed without a number; a fail report shows your score and the areas to improve.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'What the *IAP Certification Cost* in Saudi Arabia Adds Up To',
        intro: 'The IIA charges in US dollars, and the riyal’s 3.75 peg makes the IAP certification fees in Saudi Arabia easy to convert:',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ SAR 450)', 'USD 240 (≈ SAR 900)', 'USD 45 (≈ SAR 169)'],
                ['IAP exam', 'USD 310 (≈ SAR 1,163)', 'USD 445 (≈ SAR 1,669)', 'USD 165 (≈ SAR 619)'],
                ['Total', 'USD 430 (≈ SAR 1,613)', 'USD 685 (≈ SAR 2,569)', 'USD 210 (≈ SAR 788)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75 (≈ SAR 281)', 'USD 75 (≈ SAR 281)', 'USD 75 (≈ SAR 281)'],
                ['GPC IAP course fees in Saudi Arabia', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA’s 2027 prices raise the application to USD 145 (members) and USD 195 (non-members), and the exam to USD 355 and USD 475. Student prices stay at USD 45 and USD 165.',
            'Membership of the Saudi Authority of Internal Auditors includes IIA membership and unlocks member prices; compare its fee with the saving.',
            'A retake needs a new registration at the full exam fee. The IIA may collect applicable taxes, and Saudi VAT is 15%, so check the total at checkout.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'ZATCA, about VAT', url: 'https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/About-Vat.aspx' },
        ],
    },

    comparison: {
        heading: 'IAP, CIA or CISA: The Right Start for *Saudi Graduates*',
        intro: 'Early in your career, the question is which credential you can earn now and which you are working towards.',
        table: {
            columns: ['', 'IAP', 'CIA', 'CISA'],
            rows: [
                ['Issued by', 'The IIA', 'The IIA', 'ISACA'],
                ['What it shows', 'Internal audit foundations', 'Full internal audit competence, up to leading a function', 'IT audit, control and information security'],
                ['Exams', '1 exam (CIA Part 1)', '3 parts (Part 1 waived for active IAP holders)', '1 exam'],
                ['To apply', 'Government-issued photo ID', 'A degree, an active IAP or 5 years of audit experience', 'No entry requirement to sit the exam'],
                ['Experience to certify', 'None', '1–5 years, depending on education', '5 years in IS audit, control or security (some waivers)'],
                ['Exam in Arabic', 'Yes', 'Yes', 'No'],
                ['Early-career fit in Saudi Arabia', 'Students, trainees, career changers and staff without a degree', 'The next step once you have audit experience', 'Later, if your work turns to systems and cyber'],
            ],
        },
        verdict: 'If you are a student, a new graduate or moving into audit from accounts or compliance, start with the IAP: it is affordable, needs no experience and counts as CIA Part 1. Move to the CIA once you have audit experience, and consider the CISA if your audits turn to technology.',
    },

    whyGpc: {
        heading: 'What You Get with *Global Professional Certifications*',
        points: [
            { title: 'IIA India Authorized Learning Partner', text: 'GPC is an authorised partner for both the IAP and the CIA, and was named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'Taught by an experienced mentor', text: 'Arpit Garg (CA, CIA, CISA) has mentored 1,500+ professionals over 6+ years and explains the reasoning behind each answer.' },
            { title: 'Live at weekends, recorded always', text: 'Our IAP online training in Saudi Arabia runs as weekend live classes, and every topic is recorded for busy weeks at work or university.' },
            { title: 'An LMS that never expires', text: 'Recorded sessions, PPT notes and MCQs have no validity period, alongside mock tests and MCQ discussions.' },
            { title: 'Support until you pass', text: 'You get doubt-resolution sessions and end-to-end support until you clear the IAP exam.' },
            { title: 'A clear road to the CIA', text: 'The same mentor teaches CIA Parts 2 and 3 when you are ready; 200+ professionals earned their CIA in 18 months after learning with GPC.' },
        ],
    },

    enquiry: {
        heading: 'Ask Us About the *IAP Course* in Saudi Arabia',
        paragraph: 'Tell us whether you are a student, a graduate or already working, and we will send batch dates, the IAP course fees in Saudi Arabia and a plan for your IAP training in Saudi Arabia.',
    },

    testimonials: {
        heading: 'Learners *Mentored by Arpit Garg* Share Their Experience',
        paragraph: 'Professionals on The IIA certification path with GPC, from India, the Gulf and beyond.',
    },

    finalCta: {
        heading: 'Take Your First Step into *Internal Audit*',
        paragraph: 'Ask for the batch calendar, our programme fee and a study plan that fits your studies or a Sunday to Thursday week. One call shows you whether the IAP is the right start.',
        cta: 'Request My IAP Plan',
    },

    faqs: [
        {
            question: 'What is the total IAP certification cost in Saudi Arabia?',
            answer: 'Paid to The IIA, the application and exam total USD 685 (≈ SAR 2,569) for non-members, USD 430 (≈ SAR 1,613) for members and USD 210 (≈ SAR 788) for approved students. Add your training fee and any VAT to get the full IAP certification cost in Saudi Arabia.',
        },
        {
            question: 'Are there student IAP certification fees in Saudi Arabia?',
            answer: 'Yes. Approved students pay USD 45 to apply and USD 165 for the exam, if enrolled in at least 6 semester hours. These student IAP certification fees in Saudi Arabia stay the same under The IIA’s 2027 prices.',
        },
        {
            question: 'How much are the IAP course fees in Saudi Arabia at GPC?',
            answer: 'Our advisors send the current IAP course fees in Saudi Arabia with everything included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button to ask.',
        },
        {
            question: 'Can I take the IAP exam in Arabic?',
            answer: 'Yes, Arabic is one of the IAP exam languages. Arabic CIA exams move to the 2025 syllabus on 28 December 2026, so confirm the version for your exam date and study from matching material.',
        },
        {
            question: 'Can I sit the IAP exam online from Saudi Arabia?',
            answer: 'No. You can prepare through IAP online training in Saudi Arabia, but The IIA delivers the exam only at Pearson VUE test centres. Use the Pearson VUE locator to find a centre offering IIA exams in Riyadh or another Saudi city.',
        },
        {
            question: 'Does passing the IAP waive CIA Part 1?',
            answer: 'Yes. An active IAP waives CIA Part 1, leaving Parts 2 and 3, and admits you to the CIA programme even without a degree. Keep it active with 20 CPE hours a year, because the waiver applies only to active holders.',
        },
        {
            question: 'Should I take the IAP or go straight to the CIA?',
            answer: 'If you lack a degree or audit experience, take the IAP first; it is the same exam as CIA Part 1, so nothing is repeated. If you already have both, apply for the CIA directly.',
        },
        {
            question: 'How long does it take to earn the IAP?',
            answer: 'The IIA gives you two years from approval, and each registration lasts 180 days. Most candidates book a date and plan backwards; an online IAP course Saudi Arabia learners follow at weekends makes that realistic alongside work or study. Good IAP exam preparation Saudi Arabia candidates follow starts with that date.',
        },
        {
            question: 'Is the IAP worth it in Saudi Arabia?',
            answer: 'For someone starting out, usually yes. Listed companies, banks and government agencies all need internal audit units, and the IAP shows you already know the standards they work to. An IAP course in Saudi Arabia is also the cheapest way to clear one of the three CIA exams.',
        },
        {
            question: 'How do I choose the best IAP training provider in Saudi Arabia?',
            answer: "Whether you compare online programmes or a classroom IAP training institute in Saudi Arabia, check IIA learning-partner status, teaching on the current syllabus, who leads the live classes, access to recordings and MCQs, and a clear split of IIA and provider fees. That matters more than any 'best IAP training provider in Saudi Arabia' label, and it applies to every IAP certification course Saudi Arabia institutes offer.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "IAP course in Saudi Arabia from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in Saudi Arabia",
        prerequisites: "None. The IIA asks for no degree and no work experience, only a valid government-issued photo ID and an approved application.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for Saudi Arabia",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Riyadh',
            },
        ],
    },
};

export default iapSaudiArabia;
