import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in Qatar.
 *
 * Facts checked 2026-12-04 against:
 * - theiia.org: IAP page, IAP syllabus PDF V2.09.2024, IAP Guidebook,
 *   Certification Candidate Handbook (March 2026), scoring page, CIA page
 *   (Arabic 2025-syllabus switch on 28 Dec 2026), pricing and 2027 pricing
 *   pages. Global facts are the same as on iap-uae.ts.
 * - Qatarisation: Law No. 12 of 2024 on localising private-sector jobs, in
 *   force April 2025 (QNA, 1 Sep 2024; Clyde & Co, Oct 2024; Deloitte);
 *   Third National Development Strategy target of 20% Qatari participation in
 *   the private and semi-private workforce (Oxford Business Group 2025).
 * - Country facts reused from cia-qatar.ts: QFMA Governance Code 2025
 *   (Article 7, internal audit), QCB Corporate Governance Instructions for
 *   banks, Law No. 7 of 2026 amending the State Audit Bureau Law, Pillar Two
 *   (Law No. 22 of 2024), IIA Qatar chapter (since 2003), Friday–Saturday
 *   weekend, QAR peg of 3.64, no VAT in force, Robert Walters 2026 statement
 *   that Qatar pay is closely comparable to the UAE.
 * - Salaries: Cooper Fitch UAE Salary Guide 2025, used as a UAE benchmark
 *   (no Qatar-specific entry-level guide found), at 1 AED ≈ 0.991 QAR.
 * GPC claims come from content already on this site: IIA India Authorized
 * Learning Partner for CIA and IAP, Arpit Garg (CA, CIA, CISA, 6+ years,
 * 1,500+ mentored), weekend live classes with recordings, LMS with no
 * validity period, mock tests, support until learners clear, 200+ CIAs in
 * 18 months, IIA India (Delhi Branch) Shining Star award. No Gleim claim, no
 * GPC office in Qatar and no IAP testimonials are claimed.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';
const ROBERT_WALTERS_2026 =
    'https://www.robertwalters.ae/content/dam/robert-walters-redesign/country/middle-east/files/reports---e-guides-2026/Robert%20Walters%20Middle%20East%20Salary%20Survey%202026.pdf';

const iapQatar: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-qatar',
    course: 'iap',
    country: 'Qatar',
    countryCode: 'qa',

    seo: {
        title: 'IAP Course in Qatar | IAP Training, Fees in QAR | GPC',
        description: 'IAP course in Qatar for students, graduates and career changers: live online IAP training, IIA fees in QAR, eligibility, the CIA Part 1 waiver, entry-level pay and Doha exam guidance.',
        keywords: [
            'IAP course in Qatar',
            'IAP training in Qatar',
            'IAP certification course Qatar',
            'IAP exam preparation Qatar',
            'IAP training institute in Qatar',
            'IAP certification fees in Qatar',
            'Best IAP training provider in Qatar',
            'IAP course fees in Qatar',
            'IAP online training in Qatar',
            'IAP certification cost in Qatar',
            'Online IAP course Qatar',
        ],
    },

    hero: {
        h1: '*IAP Course in Qatar* to Start Your Internal Audit Career',
        intro: "Graduate audit roles in Doha ask for proof you understand the profession before anyone gives you experience. Our IAP course in Qatar helps students and career changers earn The IIA's entry credential with weekend live classes, recordings and MCQ practice, so you can pass the 125-question exam at a Doha test centre with CIA Part 1 already behind you.",
        cta: 'Speak to an IAP Mentor',
    },

    whatIs: {
        heading: 'Internal Audit Practitioner (IAP): *What It Is*',
        paragraph: "The Internal Audit Practitioner is The IIA's foundation-level designation: one exam, identical to CIA Part 1, open to anyone without a degree or experience.",
    },

    fit: {
        heading: 'Who Gains Most from the *IAP Certification* in Qatar?',
        intro: 'The IAP is designed for the start of an audit career. Before you sign up for IAP training in Qatar, check whether you see yourself here:',
        bullets: [
            'You study accounting, finance or business at a university in Qatar and want an internal audit credential on your CV before you graduate.',
            'You are a Qatari graduate entering the private sector, where Law No. 12 of 2024 now gives nationals priority for jobs, and you have been placed in audit, risk or compliance.',
            'You work in accounts or finance at a group now producing data for Qatar\'s Pillar Two tax rules and keep getting drawn into controls testing.',
            'You are a compliance or KYC officer at a QCB-supervised bank and want to move into internal audit, where the scope is wider and the path goes further.',
            'You do not hold a degree. An active IAP is The IIA\'s route into the CIA programme without one.',
            'You have just joined an audit team at a listed company or government entity and want to learn the Global Internal Audit Standards properly, not piece by piece.',
            'Skip it if you already have a degree and the experience the CIA needs: the IAP exam is CIA Part 1, so apply for the CIA directly.',
        ],
        cta: 'Ask Whether the IAP Suits Me',
    },

    eligibility: {
        heading: '*IAP Eligibility* for Qatar Candidates: Can You Apply?',
        intro: 'No degree and no experience are needed. Qatar applicants simply need valid government-issued photo ID and an application approved by The IIA.',
        table: {
            columns: ['Your starting point', 'Eligible for the IAP?', 'What comes next'],
            rows: [
                ['University student, any subject', 'Yes; student pricing if enrolled in 6+ semester hours and approved by The IIA', 'IAP now, then the CIA with Part 1 done once you graduate and gain experience'],
                ['Recent graduate without audit experience', 'Yes, with photo ID', 'CIA Parts 2 and 3; 2 years of related experience to certify with a bachelor\'s degree'],
                ['Working professional without a degree', 'Yes, with photo ID', 'An active IAP admits you to the CIA programme; certification then needs 5 years of experience'],
                ['Finance, compliance or risk staff moving into audit', 'Yes, with photo ID', 'Risk, compliance, external audit and control work count towards the CIA'],
                ['Graduate with 1–2 years of audit experience', 'Yes, but rarely needed', 'Apply for the CIA directly; Part 1 is the same exam'],
            ],
        },
        note: 'You have 90 days to complete the application and two years from approval to pass. Since 2026, IAP holders earn 20 CPE hours a year to stay active, and only an active IAP waives CIA Part 1.',
    },

    whyNotGeneric: {
        heading: 'Any Generic Course vs *IAP Course*',
        paragraphs: [
            "Qatar's 2025 QFMA Governance Code asks audit committees of listed companies to make sure their internal auditors hold strong professional qualifications and keep pace with international standards. QCB's governance instructions put bank audit staffing under the board audit committee too. A short-course certificate does little to answer that question; a passed IIA exam does.",
            'The IAP is a 125-question, proctored IIA exam on the Global Internal Audit Standards, ethics, governance, risk, control and fraud. Holders can opt in to The IIA Certification Registry, so an employer can confirm the credential rather than take a CV at its word.',
            'And none of it is wasted. The IAP exam is CIA Part 1, so if you continue, you begin the CIA with one of the three exams already passed, at a lower total cost than a generic course followed by the full CIA.',
        ],
    },

    accreditation: {
        heading: 'Our Partnership with *The IIA*',
        paragraph: "GPC is an IIA India Authorized Learning Partner for the IAP and the CIA. Our IAP programme follows The IIA's current IAP syllabus, which matches CIA Part 1, and is delivered on our LMS: recorded lessons, PPT notes and MCQs with no expiry, mock tests, MCQ discussions and live weekend classes with a mentor who clearly explains the reasoning behind answers.",
        whyItMatters: "Why it matters: a learning partner is expected to teach what The IIA actually examines. Because the IAP syllabus is public, you can hold any IAP training institute in Qatar to it: ask which syllabus version it teaches and whether its questions cover all four sections in the right weightings.",
    },

    syllabus: {
        heading: 'Four Sections of the *IAP Syllabus*',
        intro: "The IAP exam follows The IIA's IAP syllabus (version 2.09.2024), aligned to the Global Internal Audit Standards and identical to CIA Part 1. An IAP certification course Qatar candidates join should teach this version. Percentages show each section's share:",
        parts: [
            {
                title: 'Section A: Foundations of Internal Auditing (35%)',
                bullets: [
                    'The purpose and mandate of internal auditing',
                    'What an internal audit charter must contain and who approves it',
                    'Assurance and advisory services and how they differ',
                    'Threats to independence and how to manage them',
                    'The Three Lines Model and safeguards when auditors take on other roles',
                ],
            },
            {
                title: 'Section B: Ethics and Professionalism (20%)',
                bullets: [
                    'Integrity and professional courage',
                    'Objectivity, conflicts of interest and disclosing impairments',
                    'Competencies internal auditors need',
                    'Due professional care and professional scepticism',
                    'Confidentiality and proper use of information',
                ],
            },
            {
                title: 'Section C: Governance, Risk Management and Control (30%)',
                bullets: [
                    'Governance structures and the roles of board and management',
                    'Organisational culture and the control environment',
                    'Risk types, risk appetite and risk management processes',
                    'Preventive, detective and corrective controls',
                    'Control frameworks and control design',
                ],
            },
            {
                title: 'Section D: Fraud Risks (15%)',
                bullets: [
                    'The fraud triangle and typical fraud schemes',
                    'Fraud red flags and fraud risk in planning',
                    'Fraud prevention and detection controls, including whistleblowing',
                    'How internal audit supports fraud investigations',
                ],
            },
        ],
        cta: 'Reserve My Seat in the Next IAP Batch',
        sources: [{ label: 'The IIA, IAP syllabus (V2.09.2024)', url: 'https://www.theiia.org/globalassets/site/certifications/internal-audit-practitioner/iap-syllabus-final.pdf' }],
    },

    preparation: {
        heading: '*IAP Exam Preparation* Qatar: A Six-Step Plan',
        intro: 'For most candidates this is a first professional exam. IAP exam preparation Qatar students and new joiners can keep up with comes down to six steps:',
        points: [
            { title: 'Book your date before you study', text: 'You get 90 days to finish the application and two years to pass, and each registration lasts 180 days. Choose a Pearson VUE date in Doha first, then plan backwards.' },
            { title: 'Master the language of audit', text: 'Section A is 35% of the exam. Get charter, mandate, assurance, advisory, independence and objectivity precise, and scenario questions start to read clearly.' },
            { title: 'Make Saturday count', text: 'Our IAP online training in Qatar runs as weekend live classes. Saturday is your day off; Sunday is a working day in Qatar, so catch Sunday sessions from the recordings.' },
            { title: 'Train at exam speed', text: '125 questions in 150 minutes is about 72 seconds each, with no penalty for wrong answers. Time every mock, and never leave a question blank.' },
            { title: 'Use examples from Qatar', text: 'Link controls and fraud schemes to settings you know: a bank KYC file, a procurement approval in a state entity, or tax data for Pillar Two. Scenarios become easier to follow.' },
            { title: 'Decide on English or Arabic', text: 'Arabic is available. The IIA moves Arabic CIA exams to the 2025 syllabus on 28 December 2026, so confirm which version applies on your date and study matching material.' },
        ],
        cta: 'Plan My IAP Study Schedule',
    },

    salary: {
        heading: 'First-Job *Pay Benchmarks* for IAP Holders in Qatar',
        intro: "The IAP helps you compete for entry roles. We found no Qatar-only guide; Robert Walters' 2026 survey calls Qatar pay closely comparable to the UAE, so these Cooper Fitch UAE 2025 ranges, converted to QAR, are the benchmark:",
        table: {
            columns: ['Role', 'Employer type', 'Published range (AED per month)', 'Approx. QAR per month'],
            rows: [
                ['Audit Associate', 'Audit and advisory firms', '8,000 – 13,000', '7,900 – 12,900'],
                ['Audit Senior Associate', 'Audit and advisory firms', '14,000 – 19,000', '13,900 – 18,800'],
                ['Risk Consulting Associate', 'Audit and advisory firms', '13,000 – 16,000', '12,900 – 15,900'],
                ['Internal Auditor', 'Large local groups, MNCs and SMEs', '11,000 – 16,000', '10,900 – 15,900'],
                ['Compliance Officer (KYC, onboarding, CDD)', 'Banks and financial services', '16,000 – 23,000', '15,900 – 22,800'],
                ['Operational Risk Analyst', 'Banks and financial services', '17,000 – 21,000', '16,800 – 20,800'],
            ],
        },
        note: 'Figures are UAE basic salary plus fixed allowances, excluding bonuses, and are a regional benchmark rather than a Qatar survey. No guide isolates an IAP premium: the IAP helps you get shortlisted, and pay rises mostly with experience and, later, the CIA.',
        sources: [
            { label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 },
            { label: 'Robert Walters, Middle East Salary Survey 2026', url: ROBERT_WALTERS_2026 },
        ],
    },

    examStructure: {
        heading: 'How the *IAP Exam* Is Set and Scored',
        intro: 'One computer-based, multiple-choice exam, the same as CIA Part 1, taken in person.',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '125 multiple-choice'],
                ['Time', '150 minutes'],
                ['Pass mark', 'Scaled 600 on a 250–750 scale'],
                ['Delivery', 'Pearson VUE test centres only'],
                ['Languages', 'English, Arabic and 14 others'],
                ['Results', 'Within 3 weeks of the exam'],
                ['Retakes', 'After 30 days, with a new registration; up to 8 attempts in your window'],
                ['Programme window', '2 years from approval; each registration valid 180 days'],
            ],
        },
        notes: [
            'There is no remote-proctored option. Doha has Pearson VUE centres, but not every centre delivers IIA exams, so check the Pearson VUE locator before you pay.',
            'A pass report confirms the result without a number; a fail report shows your score and the areas to work on.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'Your *IAP Certification Cost* in Qatar, in QAR',
        intro: 'The IIA bills Qatar candidates in US dollars. Converted at the riyal peg of 3.64, the IAP certification fees in Qatar are:',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ QAR 437)', 'USD 240 (≈ QAR 874)', 'USD 45 (≈ QAR 164)'],
                ['IAP exam', 'USD 310 (≈ QAR 1,128)', 'USD 445 (≈ QAR 1,620)', 'USD 165 (≈ QAR 601)'],
                ['Total', 'USD 430 (≈ QAR 1,565)', 'USD 685 (≈ QAR 2,493)', 'USD 210 (≈ QAR 764)'],
                ['Pearson VUE reschedule or cancellation', 'USD 75 (≈ QAR 273)', 'USD 75 (≈ QAR 273)', 'USD 75 (≈ QAR 273)'],
                ['GPC IAP course fees in Qatar', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: the application rises to USD 145 for members and USD 195 for non-members, and the exam to USD 355 and USD 475. Student prices stay at USD 45 and USD 165.',
            'Member pricing comes with IIA membership, which you can take through IIA Qatar, the Doha chapter active since 2003. Student pricing needs enrolment in 6+ semester hours and approved documents.',
            'Qatar had not introduced VAT at the time of writing; The IIA notes that applicable local taxes may be collected. A retake needs a new registration at the full exam fee.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'IIA Qatar, about the chapter', url: 'https://www.theiia.org/en/affiliates/IIA-Qatar/about-us/' },
        ],
    },

    comparison: {
        heading: 'IAP, CIA or CISA: Where Should a *Qatar Newcomer* Start?',
        intro: 'Early in your career, the question is which credential you can earn now and which you are working towards.',
        table: {
            columns: ['', 'IAP', 'CIA', 'CISA'],
            rows: [
                ['Issued by', 'The IIA', 'The IIA', 'ISACA'],
                ['What it shows', 'Foundation internal audit knowledge', 'Full internal audit competence, up to leading a function', 'IT audit, controls and information security'],
                ['Exams', '1 exam (CIA Part 1)', '3 parts (Part 1 waived for active IAP holders)', '1 exam'],
                ['To apply', 'Government-issued photo ID', 'A degree, an active IAP or 5 years of audit experience', 'Anyone may sit the exam'],
                ['Experience to certify', 'None', '1–5 years, depending on education', '5 years in IS audit, control or security (some waivers)'],
                ['Exam-route fees, non-member', 'USD 685 in total', 'USD 1,515 in total', 'Set by ISACA'],
                ['Early-career fit in Qatar', 'Students, Qatari graduates, career changers, staff without a degree', 'The next step once you have audit experience', 'Later, if your work turns to systems and cyber'],
            ],
        },
        verdict: 'Students, new graduates and people moving across from finance or compliance should start with the IAP: it is affordable, needs no experience and counts as CIA Part 1. Move to the CIA once you have audit experience, and consider the CISA later if technology becomes your focus.',
    },

    whyGpc: {
        heading: 'What You Get with *Global Professional Certifications*',
        points: [
            { title: 'An IIA learning partner', text: 'GPC is an IIA India Authorized Learning Partner for the IAP and the CIA, named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'Taught by a practitioner', text: 'Arpit Garg (CA, CIA, CISA) has mentored 1,500+ professionals over 6+ years and explains why answers are right, not just which.' },
            { title: 'Weekend classes, full recordings', text: 'Our IAP online training in Qatar runs live at weekends, and every lesson is recorded for exam season or a busy month at work.' },
            { title: 'Learning material that stays', text: 'Recorded lessons, PPT notes and MCQs remain on the LMS with no validity period, alongside mock tests and MCQ discussions.' },
            { title: 'Help until you pass', text: 'You get end-to-end support until you clear the IAP exam, including doubt-solving sessions along the way.' },
            { title: 'A clear road to the CIA', text: 'The same mentor teaches CIA Parts 2 and 3 when you are ready; 200+ professionals earned their CIA in 18 months after learning with GPC.' },
        ],
    },

    enquiry: {
        heading: 'Plan Your *IAP Training* in Qatar',
        paragraph: 'Tell us whether you are studying, newly graduated or working, and an advisor will send batch dates, the IAP course fees in Qatar and a study plan for your IAP training in Qatar.',
    },

    testimonials: {
        heading: 'Learners *Mentored by Arpit Garg*',
        paragraph: 'Professionals who followed The IIA certification path with GPC, including auditors working across the Gulf.',
    },

    finalCta: {
        heading: 'Begin Your *Audit Career* in Qatar',
        paragraph: 'Ask for batch dates, the programme fee and a study plan that fits your classes or your Sunday-to-Thursday job. One call tells you if the IAP is the right first step.',
        cta: 'Send Me the IAP Plan',
    },

    faqs: [
        {
            question: 'What is the total IAP certification cost in Qatar?',
            answer: "IIA fees for the application and exam total USD 685 (≈ QAR 2,493) for non-members, USD 430 (≈ QAR 1,565) for members and USD 210 (≈ QAR 764) for approved students. Add your training fee for the full IAP certification cost in Qatar.",
        },
        {
            question: 'Are IAP certification fees in Qatar lower for students?',
            answer: 'Yes. Approved students pay USD 45 to apply and USD 165 for the exam, if enrolled in at least 6 semester hours. These student IAP certification fees in Qatar are unchanged in The IIA\'s published 2027 prices.',
        },
        {
            question: 'How much are the IAP course fees in Qatar at GPC?',
            answer: 'Our advisors share the current IAP course fees in Qatar and what is included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button to request them.',
        },
        {
            question: 'Should I take the IAP or go straight to the CIA?',
            answer: 'Without a degree or audit experience, take the IAP first; it is the same exam as CIA Part 1, so nothing is lost. With a degree and audit experience, apply for the CIA directly.',
        },
        {
            question: 'Does the IAP waive CIA Part 1?',
            answer: 'Yes, while it is active. An active IAP waives CIA Part 1 and lets you enter the CIA programme without a degree, though CIA certification still needs experience. Keep it active with 20 CPE hours a year.',
        },
        {
            question: 'Can I sit the IAP exam online from Qatar?',
            answer: 'No. You can prepare through IAP online training in Qatar, but The IIA delivers the exam at Pearson VUE test centres. Use the Pearson VUE locator to find a Doha centre offering IIA exams.',
        },
        {
            question: 'Can I take the IAP exam in Arabic?',
            answer: 'Yes, Arabic is an IAP exam language. The Arabic CIA exams move to the 2025 syllabus on 28 December 2026, so check the version for your exam date and study from matching material.',
        },
        {
            question: 'Is there an online IAP course Qatar students can fit around university?',
            answer: 'Yes. Our online IAP course Qatar learners follow runs as weekend live classes with recordings, so lectures, assignments or a Sunday shift do not leave you behind. Solid IAP exam preparation Qatar students can sustain starts with booking an exam date.',
        },
        {
            question: 'Is the IAP worth it for a career in Qatar?',
            answer: 'For newcomers, usually. It supports applications for audit associate, internal auditor, compliance and risk analyst roles, and an IAP course in Qatar is the cheapest way to clear one of the three CIA exams. It also shows Qatari graduates entering the private sector a clear professional path.',
        },
        {
            question: 'How do I choose the best IAP training provider in Qatar?',
            answer: "Whether you compare online options or an IAP training institute in Qatar, check IIA learning-partner status, teaching on the current syllabus, who leads live classes, access to recordings and MCQs, and a clear split between IIA fees and the provider's fee. That says more than a 'best IAP training provider in Qatar' label, and it applies to any IAP certification course Qatar institutes offer.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "IAP course in Qatar from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in Qatar",
        prerequisites: "None. The IIA asks for no degree and no work experience, only a valid government-issued photo ID and an approved application.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for Qatar",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Qatar',
            },
        ],
    },
};

export default iapQatar;
