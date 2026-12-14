import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in UAE.
 *
 * Facts checked 2026-12-03 against:
 * - theiia.org: IAP page (no degree or experience needed, government ID,
 *   90 days to complete the application, 2-year programme window, 125 MCQs in
 *   150 minutes, test-centre delivery, language list incl. Arabic, 20 CPE
 *   hours a year from 2026, Part 1 waiver for active IAP holders); IAP
 *   syllabus PDF V2.09.2024 (four sections and weightings, identical to CIA
 *   Part 1 2025); IAP Guidebook ("Once you pass IAP, you've completed Part 1
 *   of the CIA exam"); Certification Candidate Handbook, March 2026 (600 on a
 *   250–750 scale, 180-day registrations, 30-day retake wait, maximum 8
 *   attempts, CIA experience for active IAP holders without a degree =
 *   5 years, test centres only); scoring page (results within 3 weeks from
 *   1 Apr 2026); CIA page (Arabic CIA moves to the 2025 syllabus on
 *   28 Dec 2026); pricing and 2027 pricing pages.
 * - Emiratisation: Gulf News, 30 Oct 2026 (2% a year for firms with 50+
 *   staff, second-half 2026 target due 31 Dec 2026, Nafis).
 * - E-invoicing: KPMG TaxNewsFlash, 22 Jul 2026 (businesses with revenue of
 *   AED 50m+ go live 1 Jan 2027; others 1 Jul 2027; government 1 Oct 2027).
 * - UAE IAA student outreach: GBS Dubai career session with the UAE IAA,
 *   6 May 2026.
 * - Salaries: Cooper Fitch UAE Salary Guide 2025 (the latest edition with a
 *   public PDF; the 2026 guide sits behind a request form).
 * GPC claims come from content already published on this site: IIA India
 * Authorized Learning Partner for CIA and IAP, Arpit Garg (CA, CIA, CISA,
 * 6+ years, 1,500+ mentored), weekend live classes or recordings, LMS with
 * recorded sessions, PPT notes and MCQs with no validity period, mock tests,
 * support until learners clear, 200+ CIAs in 18 months, IIA India (Delhi
 * Branch) Shining Star award. Iap.tsx does not say GPC uses Gleim for the
 * IAP, so no Gleim claim is made here. No UAE office and no IAP testimonials
 * are claimed.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';

const iapUae: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-uae',
    course: 'iap',
    country: 'UAE',
    countryCode: 'ae',

    seo: {
        title: 'IAP Course in UAE | IAP Training, Fees & Exam Prep | GPC',
        description: 'IAP course in UAE for graduates and career changers: live online IAP training, IIA fees in AED, eligibility, the CIA Part 1 waiver, salaries and exam guidance.',
        keywords: [
            'IAP course in UAE',
            'IAP training in UAE',
            'IAP certification course UAE',
            'IAP exam preparation UAE',
            'IAP training institute in UAE',
            'IAP certification fees in UAE',
            'Best IAP training provider in UAE',
            'IAP course fees in UAE',
            'IAP online training in UAE',
            'IAP certification cost in UAE',
            'Online IAP course UAE',
        ],
    },

    hero: {
        h1: '*IAP Course in UAE* for Your First Internal Audit Role',
        intro: "Most junior internal audit roles in the UAE ask for experience you cannot get without a first job. Our IAP course in UAE helps graduates and career changers earn The IIA's entry-level credential first, with weekend live classes, recorded lessons and MCQ practice, so you can pass the 125-question exam and walk into interviews with CIA Part 1 already done.",
        cta: 'Talk to an IAP Advisor',
    },

    whatIs: {
        heading: 'What Is the *IAP Certification*?',
        paragraph: "The Internal Audit Practitioner (IAP) is The IIA's entry-level designation, earned by passing one exam, CIA Part 1, with no degree or experience required.",
    },

    fit: {
        heading: 'Is the *IAP* Right for You in the UAE?',
        intro: 'The IAP is built for people at the start of an audit career. Before you commit to IAP training in UAE, see whether one of these sounds like you:',
        bullets: [
            'You are a final-year student or recent graduate from a UAE university and want something on your CV that says internal audit, not just accounting or business.',
            'You are an Emirati graduate joining a private-sector employer, where firms with 50 or more staff must raise skilled Emirati headcount by 2% a year, and you have been placed in audit, risk or compliance.',
            'You work in accounts payable, receivables or finance and keep getting pulled into controls work as Corporate Tax settles in and e-invoicing goes live for large businesses on 1 January 2027.',
            'You are a KYC or compliance officer at a bank and want to move into internal audit, where the work is broader and the career path leads further.',
            'You have no university degree. An active IAP is how The IIA lets you enter the CIA programme without one.',
            'You have just started your first in-house audit role and need to learn the Global Internal Audit Standards properly rather than pick them up piecemeal.',
            'It is probably not for you if you already hold a degree plus the experience the CIA needs. Go straight to the CIA: the IAP exam is CIA Part 1, so you would sit the same exam anyway.',
        ],
        cta: 'Check If the IAP Fits Me',
    },

    eligibility: {
        heading: '*IAP Eligibility* Requirements in the UAE',
        intro: 'The IIA asks for no degree and no work experience. You need a valid government-issued photo ID and an approved application.',
        table: {
            columns: ['Candidate profile', 'Can you apply for the IAP?', 'Where it leads'],
            rows: [
                ['University student, any discipline', 'Yes. Student pricing applies if you study at least 6 semester hours and The IIA approves your documents', 'IAP now; the CIA later, once you have a degree and experience, with Part 1 already done'],
                ['Recent graduate, no audit experience', 'Yes, with photo ID only', 'IAP first, then CIA Parts 2 and 3; 2 years of internal audit or related experience to become a CIA with a bachelor\'s degree'],
                ['Professional without a degree', 'Yes, with photo ID only', 'An active IAP admits you to the CIA programme without a degree; CIA certification then needs 5 years of experience'],
                ['Accountant, compliance or risk officer moving into audit', 'Yes, with photo ID only', 'Compliance, risk management, external audit and internal control experience count towards the CIA requirement'],
                ['Degree holder with 1–2 years of audit experience', 'Yes, but usually unnecessary', 'You can apply for the CIA directly; Part 1 is the same exam either way'],
            ],
        },
        note: 'You get 90 days to complete the application and two years from approval to pass the exam. From 2026, IAP holders must earn 20 CPE hours a year to stay active, and only an active IAP carries the CIA Part 1 waiver.',
    },

    whyNotGeneric: {
        heading: 'Why the *IAP* and Not a Generic Audit Course?',
        paragraphs: [
            'When a UAE bank, audit firm or government entity shortlists graduates for an audit role, a certificate of attendance from a two-day course says you sat in a room. The IAP says you passed a 125-question, proctored IIA exam on the Global Internal Audit Standards, ethics, risk, control and fraud. It is also checkable: IAP holders can opt in to The IIA Certification Registry.',
            'The demand is real. The Central Bank expects banks and insurers to run an independent internal audit function, listed companies must keep an internal audit department under SCA rules, and federal and emirate-level audit authorities require internal audit units in government entities. Every one of those teams needs junior staff who already understand charters, independence and the Three Lines Model.',
            'Nothing you study is wasted. A generic short course ends when the course does, but the IAP is CIA Part 1. If you decide to go further, you start the CIA with one of three exams already behind you.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA*',
        paragraph: "Global Professional Certifications is an IIA India Authorized Learning Partner for both the CIA and the IAP. Our IAP programme follows The IIA's current IAP syllabus, the same content as CIA Part 1, and runs on our LMS: recorded lessons, PPT notes and MCQs with no validity limit, plus mock tests, MCQ discussions and weekend live classes with a mentor.",
        whyItMatters: "Why it matters: an authorised learning partner is expected to keep its teaching in line with what The IIA actually examines. The IIA publishes the IAP syllabus openly, so you can test any IAP training institute in UAE against it: ask which syllabus version they teach and whether their question bank covers all four sections in the right proportions.",
    },

    syllabus: {
        heading: 'The IAP *Syllabus*: What the Exam Covers',
        intro: "The IAP exam follows The IIA's IAP syllabus (version 2.09.2024), aligned to the Global Internal Audit Standards and identical to CIA Part 1. Any IAP certification course UAE candidates choose should teach this version. Weightings show how much of the exam each section carries:",
        parts: [
            {
                title: 'Section A: Foundations of Internal Auditing (35%)',
                bullets: [
                    'The Purpose of Internal Auditing and the internal audit mandate',
                    'Internal audit charter requirements and board approval',
                    'Assurance versus advisory services, and the types of each',
                    'Threats to internal audit independence',
                    "The IIA's Three Lines Model and safeguards for first- and second-line work",
                ],
            },
            {
                title: 'Section B: Ethics and Professionalism (20%)',
                bullets: [
                    'Integrity and professional courage',
                    'Objectivity, conflicts of interest and when to disclose impairments',
                    'Knowledge, skills and competencies of internal auditors',
                    'Due professional care and professional scepticism',
                    'Confidentiality and appropriate use of information',
                ],
            },
            {
                title: 'Section C: Governance, Risk Management and Control (30%)',
                bullets: [
                    'Organisational governance and the roles of the board and management',
                    'Culture, the control environment and ethical and compliance issues',
                    'Risk types, risk appetite and the risk management process',
                    'Preventive, detective and corrective controls',
                    'Internal control frameworks and control design',
                ],
            },
            {
                title: 'Section D: Fraud Risks (15%)',
                bullets: [
                    'The fraud triangle and common fraud schemes',
                    'Fraud risk in engagement planning and red flags',
                    'Controls that prevent and detect fraud, from segregation of duties to whistleblower hotlines',
                    "Internal audit's role in fraud investigations",
                ],
            },
        ],
        cta: 'Ask About the Next IAP Batch',
        sources: [{ label: 'The IIA, IAP syllabus (V2.09.2024)', url: 'https://www.theiia.org/globalassets/site/certifications/internal-audit-practitioner/iap-syllabus-final.pdf' }],
    },

    preparation: {
        heading: '*IAP Exam Preparation* in UAE: Six Steps for First-Time Candidates',
        intro: 'For most candidates this is their first professional exam. Good IAP exam preparation UAE candidates can follow alongside a job or final-year studies comes down to six things:',
        points: [
            { title: 'Apply early, then book a date', text: 'You have 90 days to finish the application and two years from approval to pass. Each exam registration lasts 180 days, so pick a Pearson VUE date and plan backwards from it.' },
            { title: 'Learn the vocabulary first', text: 'Charter, mandate, assurance, advisory, independence, objectivity: Section A alone is 35% of the exam. Once these terms are precise, scenario questions get much easier.' },
            { title: 'Use the weekend well', text: 'Our online IAP course UAE learners join runs as weekend live classes, with recordings for weeks when work or exams get in the way. Keep weekday evenings for short MCQ sets.' },
            { title: 'Practise at exam pace', text: "125 questions in 150 minutes gives you about 72 seconds each, with no penalty for wrong answers. Time your mock tests, and consider The IIA's own CIA Part 1 practice questions." },
            { title: 'Tie topics to UAE workplaces', text: 'Link each control or fraud scheme to something familiar: a VAT invoice check, a Corporate Tax adjustment, a KYC file, an e-invoicing rollout. Exam scenarios are easier to read that way.' },
            { title: 'Choose English or Arabic early', text: 'The IAP exam is offered in Arabic. The IIA moves the Arabic CIA exams to the 2025 syllabus on 28 December 2026, so check which version applies on your date and study from matching material.' },
        ],
        cta: 'Plan My IAP Study Schedule',
    },

    salary: {
        heading: 'Entry-Level *Salaries* an IAP Holder Can Target in the UAE',
        intro: 'The IAP is an entry credential, so the useful question is which first roles it helps you compete for. These monthly ranges come from the Cooper Fitch UAE Salary Guide 2025:',
        table: {
            columns: ['Role', 'Employer type', 'Monthly salary (AED)'],
            rows: [
                ['Audit Associate', 'Audit and advisory firms', '8,000 – 13,000'],
                ['Audit Senior Associate', 'Audit and advisory firms', '14,000 – 19,000'],
                ['Risk Consulting Associate', 'Audit and advisory firms', '13,000 – 16,000'],
                ['Internal Auditor', 'Large local groups, MNCs and SMEs', '11,000 – 16,000'],
                ['Financial Accountant', 'Large local groups and MNCs', '8,000 – 13,000'],
                ['Compliance Officer (KYC, onboarding, CDD)', 'Banks and financial services', '16,000 – 23,000'],
                ['Operational Risk Analyst', 'Banks and financial services', '17,000 – 21,000'],
            ],
        },
        note: 'Figures are basic salary plus fixed allowances and exclude bonuses. The guide does not isolate an IAP premium: treat the IAP as what gets a graduate or career changer shortlisted for these roles, not as a pay rise in itself. Pay moves most once you add experience and, later, the CIA.',
        sources: [{ label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 }],
    },

    examStructure: {
        heading: 'IAP *Exam Structure*: Questions, Time and Passing Score',
        intro: 'There is one computer-based, multiple-choice exam. It is the same exam as CIA Part 1.',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '125 multiple-choice questions'],
                ['Time', '150 minutes'],
                ['Passing score', '600 on a 250–750 scale'],
                ['Delivery', 'Pearson VUE test centres'],
                ['Languages', 'English, Arabic and 14 other languages'],
                ['Results', 'Within 3 weeks of your exam date'],
                ['Retakes', 'After 30 days, with a new registration; up to 8 attempts within your programme window'],
                ['Programme window', '2 years from approval; each registration valid for 180 days'],
            ],
        },
        notes: [
            "The IIA's March 2026 candidate handbook describes delivery at Pearson VUE test centres only, so plan to sit the exam in person. Check the Pearson VUE locator for current IIA availability in Dubai and Abu Dhabi before booking.",
            'If you pass, your score report says so without a number. If you fail, it shows your score and the syllabus areas to improve.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*IAP Certification Cost* in UAE',
        intro: 'The IIA charges UAE candidates its standard USD prices. These are the IAP certification fees in UAE, with approximate AED at the fixed rate of 3.6725:',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ AED 441)', 'USD 240 (≈ AED 881)', 'USD 45 (≈ AED 165)'],
                ['IAP exam', 'USD 310 (≈ AED 1,138)', 'USD 445 (≈ AED 1,634)', 'USD 165 (≈ AED 606)'],
                ['Total', 'USD 430 (≈ AED 1,579)', 'USD 685 (≈ AED 2,516)', 'USD 210 (≈ AED 771)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75 (≈ AED 275)', 'USD 75 (≈ AED 275)', 'USD 75 (≈ AED 275)'],
                ['GPC IAP course fees in UAE', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: the application becomes USD 145 for members and USD 195 for non-members, and the exam USD 355 and USD 475. Student prices stay at USD 45 and USD 165. Check theiia.org for the price on your registration date.',
            'Student pricing requires enrolment in at least 6 semester hours and prior approval of your documents. A retake needs a new exam registration at the full exam fee.',
            'Taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
        ],
    },

    comparison: {
        heading: 'IAP vs CIA vs CISA: Which Suits an *Early-Career* Professional?',
        intro: 'If you are new to audit, the real question is which credential you can earn now and which you are building towards.',
        table: {
            columns: ['', 'IAP', 'CIA', 'CISA'],
            rows: [
                ['Awarding body', 'The IIA', 'The IIA', 'ISACA'],
                ['What it shows', 'Foundational internal audit knowledge', 'Full internal audit competence, up to running a function', 'IT audit, controls and information security'],
                ['Exams', '1 exam (CIA Part 1)', '3 parts (Part 1 waived for active IAP holders)', '1 exam'],
                ['To apply', 'Government-issued photo ID', 'A degree, an active IAP or 5 years of audit experience', 'No entry requirement to sit the exam'],
                ['Experience to be certified', 'None', '1–5 years, depending on education', '5 years in IS audit, control or security (some waivers)'],
                ['IIA exam fees, non-member', 'USD 685 in total', 'USD 1,515 in total (exam route)', 'Set by ISACA'],
                ['Early-career fit in the UAE', 'Students, graduates, career changers and staff without a degree', 'The next step once you have audit experience', 'Later, if your work turns to systems and cyber controls'],
            ],
        },
        verdict: 'If you are a student, a recent graduate or moving into audit from finance or compliance, start with the IAP: it is affordable, needs no experience and counts as CIA Part 1. Move on to the CIA once you have audit experience. Keep the CISA in mind for later if your audits turn towards technology.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'IIA India Authorized Learning Partner', text: 'GPC is an IIA India Authorized Learning Partner for both the IAP and the CIA, and was named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'A mentor who has done it', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years and teaches the concepts behind the questions.' },
            { title: 'Live or recorded, your choice', text: 'Our IAP online training in UAE runs as weekend live classes, and every topic is also recorded, so a busy month at work or university does not set you back.' },
            { title: 'LMS with no expiry', text: 'Recorded sessions, PPT notes and MCQs stay in your LMS with no validity period, alongside mock tests and MCQ discussions.' },
            { title: 'Support until you pass', text: 'Enrol with us and get end-to-end support until you clear the IAP exam, with doubt-resolution sessions along the way.' },
            { title: 'A path that continues to the CIA', text: 'When you are ready for CIA Parts 2 and 3, the same mentor teaches them. 200+ professionals earned their CIA in 18 months after learning with GPC.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *IAP Course* in UAE',
        paragraph: 'Tell us whether you are studying, newly graduated or already working, and we will share upcoming batch dates, the IAP course fees in UAE and a study plan for your IAP training in UAE.',
    },

    testimonials: {
        heading: 'What Learners *Mentored by Arpit Garg* Say',
        paragraph: 'Professionals on The IIA certification path with GPC, including auditors working in the UAE and across the Gulf.',
    },

    finalCta: {
        heading: 'Start Your *Internal Audit Career* in the UAE',
        paragraph: 'Get the batch calendar, programme fee and a study plan that fits your job or studies. One call with our advisors will tell you if the IAP is the right first step for you.',
        cta: 'Get My IAP Study Plan',
    },

    faqs: [
        {
            question: 'How much is the IAP certification cost in UAE?',
            answer: "The IIA's fees total USD 685 (≈ AED 2,516) for non-members, USD 430 (≈ AED 1,579) for IIA members and USD 210 (≈ AED 771) for approved students, covering the application and the exam. Training is separate, so add your provider's fee to get the full IAP certification cost in UAE.",
        },
        {
            question: 'What are the IAP certification fees in UAE for students?',
            answer: 'Students pay USD 45 to apply and USD 165 for the exam, provided they are enrolled in at least 6 semester hours and The IIA has approved their documents. These student IAP certification fees in UAE stay the same under the published 2027 prices.',
        },
        {
            question: 'What are the IAP course fees in UAE at GPC?',
            answer: 'Our advisors share the current IAP course fees in UAE along with what is included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button on this page to request them.',
        },
        {
            question: 'IAP or CIA: which should I take first?',
            answer: 'If you have no degree or no audit experience yet, take the IAP first. It is the same exam as CIA Part 1, so nothing is lost. If you already have a degree and audit experience, apply for the CIA directly instead.',
        },
        {
            question: 'Does the IAP waive CIA Part 1?',
            answer: "Yes. An active IAP waives CIA Part 1, so you sit only Parts 2 and 3. It also lets you enter the CIA programme without a degree, though you still need the CIA's experience to be certified. Keep the IAP active with 20 CPE hours a year, because the waiver applies only to active holders.",
        },
        {
            question: 'Can I take the IAP exam online from the UAE?',
            answer: "You can prepare online, but the exam itself is taken in person. The IIA's current candidate handbook describes delivery at Pearson VUE test centres, so you study through IAP online training in UAE and sit the exam at a centre, for example in Dubai or Abu Dhabi.",
        },
        {
            question: 'Is the IAP exam available in Arabic?',
            answer: 'Yes, Arabic is one of the IAP exam languages. The IIA moves the Arabic CIA exams to the 2025 syllabus on 28 December 2026, so confirm the syllabus version for your exam date and make sure your study material matches it.',
        },
        {
            question: 'How long does it take to get the IAP?',
            answer: 'The IIA gives you two years from approval, and each exam registration lasts 180 days. Most candidates book a date first and work backwards. A structured online IAP course UAE learners can follow on weekends makes that plan realistic alongside a job or degree. For IAP exam preparation UAE candidates can manage alongside work, follow the six steps on this page.',
        },
        {
            question: 'Is the IAP worth it in the UAE, and what jobs does it lead to?',
            answer: "For someone starting out, usually yes. It helps you compete for roles such as audit associate, internal auditor, compliance officer or risk analyst, which Cooper Fitch's 2025 guide puts at roughly AED 8,000–23,000 a month. An IAP course in UAE is also the cheapest way to get one of the three CIA exams behind you.",
        },
        {
            question: 'How do I choose the best IAP training provider in UAE?',
            answer: "Whether you pick an online provider or an IAP training institute in UAE with a classroom, check five things: IIA learning-partner status, teaching on the current IAP syllabus, who teaches the live classes, access to recordings and MCQs, and a clear split between IIA fees and the provider's fee. That tells you more than any 'best IAP training provider in UAE' label, and it applies to any IAP certification course UAE institutes advertise.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "IAP course in UAE from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in the UAE",
        prerequisites: "None. The IIA asks for no degree and no work experience, only a valid government-issued photo ID and an approved application.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for UAE",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Dubai',
            },
        ],
    },
};

export default iapUae;
