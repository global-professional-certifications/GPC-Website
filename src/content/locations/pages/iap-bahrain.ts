import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in Bahrain.
 *
 * Facts checked 2026-12-04. IIA facts as verified for iap-uae.ts on
 * 2026-12-03: IAP page (no degree or experience, government ID, 90 days to
 * complete the application, 2-year window, 125 MCQs in 150 minutes, languages
 * incl. Arabic, 20 CPE hours a year from 2026, Part 1 waiver for active
 * holders), IAP syllabus V2.09.2024, Certification Candidate Handbook (March
 * 2026: 600 on 250-750, 180-day registrations, 30-day retake wait, 8 attempts,
 * test centres only, 5 years' experience for CIA without a degree), scoring
 * page (results within 3 weeks), pricing and 2027 pricing pages, Arabic CIA
 * 2025-syllabus switch on 28 Dec 2026.
 * Bahrain facts as checked for cia-bahrain.ts on 2026-12-03:
 *  - CBB Rulebook Volume 1, HC module (IIA standards in the internal audit
 *    charter, staff to adhere to them, head of IA reporting to the audit
 *    committee); Volume 2, SG module (internal Shari'a audit function).
 *  - Corporate Governance Code (audit committee requirement).
 *  - VAT 10% from 1 Jan 2022; DMTT from 1 Jan 2025 (Decree-Law 11 of 2024).
 *  - NAO 23rd annual report: about 1,052 recommendations (News of Bahrain).
 *  - Friday-Saturday weekend; BHD 0.376 per USD peg.
 *  - Tamkeen: IAP listing and provider approval not confirmed, so the page
 *    only tells readers to check with Tamkeen.
 *  - IIA Bahrain Chapter page on theiia.org.
 * Salary: Cooper Fitch UAE Salary Guide 2025 rows (as used for iap-uae.ts)
 * converted at BHD = AED x (0.376 / 3.6725); Robert Walters' Middle East
 * Salary Survey 2026 states Bahrain ranges are closely comparable to the
 * UAE's. No recruiter guide with Bahrain entry-level audit tables was found.
 * GPC claims (IIA India Authorized Learning Partner for CIA and IAP, Arpit
 * Garg CA CIA CISA, 6+ years, 1,500+ mentored, weekend live classes and
 * recordings, LMS with no validity period, mock tests, support until learners
 * clear, Shining Star award) come from content already on this site. No Gleim
 * claim for the IAP, no Bahrain office, no IAP testimonials claimed.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';
const RW_2026 = 'https://www.robertwalters.ae/content/dam/robert-walters-redesign/country/middle-east/files/reports---e-guides-2026/Robert%20Walters%20Middle%20East%20Salary%20Survey%202026.pdf';

const iapBahrain: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-bahrain',
    course: 'iap',
    country: 'Bahrain',
    countryCode: 'bh',

    seo: {
        title: 'IAP Course in Bahrain | IAP Training, Fees in BHD & Exam Prep | GPC',
        description: 'IAP course in Bahrain for students, graduates and career changers: live online IAP training, IIA fees in BHD, eligibility, the CIA Part 1 waiver, entry-level salaries and exam tips.',
        keywords: [
            'IAP course in Bahrain',
            'IAP training in Bahrain',
            'IAP certification course Bahrain',
            'IAP exam preparation Bahrain',
            'IAP training institute in Bahrain',
            'IAP certification fees in Bahrain',
            'Best IAP training provider in Bahrain',
            'IAP course fees in Bahrain',
            'IAP online training in Bahrain',
            'IAP certification cost in Bahrain',
            'Online IAP course Bahrain',
        ],
    },

    hero: {
        h1: 'An *IAP Course in Bahrain* to Start Your Audit Career',
        intro: "Bahrain's banks must staff internal audit to The IIA's standards, yet graduate roles still ask for experience you do not have. Our IAP course in Bahrain closes that gap: weekend live classes online, recorded lessons and MCQ practice for The IIA's entry-level exam, so you can reach interviews with a recognised credential and CIA Part 1 already passed.",
        cta: 'Talk to an IAP Advisor',
    },

    whatIs: {
        heading: '*IAP certification*: What to know',
        paragraph: "The Internal Audit Practitioner (IAP) is The IIA's entry-level designation, earned through one exam identical to CIA Part 1, with no degree required.",
    },

    fit: {
        heading: 'Is the *IAP* the Right First Step for You in Bahrain?',
        intro: 'The IAP is designed for people at the very start of an audit career. IAP training in Bahrain makes most sense if you recognise yourself here:',
        bullets: [
            'You are studying accounting, finance or business at a Bahraini university and want an internal audit credential on your CV before you graduate.',
            'You have just joined a bank or insurer as a trainee and been placed in audit, risk or compliance, where the CBB rulebook expects internal audit to follow IIA standards.',
            "You work in an Islamic bank's operations or finance team and want a route into its internal audit or internal Shari'a audit function.",
            'You handle invoices, VAT returns or reconciliations and are increasingly asked about controls as VAT at 10% and the domestic minimum top-up tax raise the stakes.',
            'You have no university degree. An active IAP is how The IIA lets you enter the CIA programme without one.',
            'You are a Bahraini graduate exploring support for professional qualifications and want an affordable, recognised first credential.',
            'It is probably not for you if you already hold a degree and the experience the CIA needs. Go straight to the CIA: the IAP exam is CIA Part 1 anyway.',
        ],
        cta: 'Check Whether the IAP Suits Me',
    },

    eligibility: {
        heading: 'Who Can Apply for the *IAP* from Bahrain',
        intro: 'The IIA sets no degree or work-experience requirement. Bahrain applicants need valid government-issued photo ID and an application The IIA approves.',
        table: {
            columns: ['Your situation', 'Eligible for the IAP?', 'What comes next'],
            rows: [
                ['University student, any subject', 'Yes; student pricing if you study at least 6 semester hours and The IIA approves your documents', 'The CIA later, with Part 1 already done'],
                ['Fresh graduate with no audit experience', 'Yes, with photo ID only', 'CIA Parts 2 and 3; with a bachelor\'s, 2 years of internal audit or related work to be certified'],
                ['Working professional without a degree', 'Yes, with photo ID only', 'An active IAP admits you to the CIA programme; certification then needs 5 years of experience'],
                ['Accountant, compliance or risk officer changing track', 'Yes, with photo ID only', 'Compliance, risk, external audit and internal control experience count towards the CIA'],
                ['Graduate with 1–2 years in audit', 'Yes, but often unnecessary', 'Apply for the CIA directly; Part 1 is the same exam'],
            ],
        },
        note: 'You have 90 days to finish the application and two years from approval to pass. From 2026, IAP holders earn 20 CPE hours a year to stay active, and only an active IAP waives CIA Part 1.',
    },

    whyNotGeneric: {
        heading: 'Why Choose the *IAP* over a Short Audit Workshop',
        paragraphs: [
            "The Central Bank of Bahrain's High-Level Controls module says a bank's internal audit charter must follow The IIA's standards and that audit staff must adhere to them. When a Manama bank recruits a junior auditor, a passed IIA exam on those standards says far more than a certificate of attendance.",
            'Demand is not limited to banks. Companies under the Corporate Governance Code need audit committees, Islamic banks run internal Shari\'a audit functions, and the National Audit Office issued around 1,052 recommendations in its latest annual report. Each of those audit teams needs juniors who understand charters, independence and controls.',
            'Nothing is wasted. A workshop certificate ends with the workshop, but the IAP is CIA Part 1. If you continue, you begin the CIA with one of three exams already behind you.',
        ],
    },

    accreditation: {
        heading: 'GPC and *The IIA*',
        paragraph: "Global Professional Certifications is an IIA India Authorized Learning Partner for both the IAP and the CIA. Our IAP programme follows The IIA's current IAP syllabus, identical to CIA Part 1, and runs on our LMS with recorded lessons, PPT notes and MCQs that never expire, plus mock tests, MCQ discussions and weekend live classes with an expert mentor.",
        whyItMatters: "Why it matters: a learning partner is expected to teach what The IIA actually examines. Because The IIA publishes the IAP syllabus openly, you can test any IAP training institute in Bahrain against it: ask which syllabus version it teaches and whether its question bank covers all four sections in the right proportions.",
    },

    syllabus: {
        heading: 'What the *IAP Exam* Covers, Section by Section',
        intro: "The exam follows The IIA's IAP syllabus (version 2.09.2024), built on the Global Internal Audit Standards and identical to CIA Part 1. Any IAP certification course Bahrain candidates choose should teach this version. Each percentage is that section's share of the exam:",
        parts: [
            {
                title: 'Section A: Foundations of Internal Auditing (35%)',
                bullets: [
                    'The Purpose of Internal Auditing and the internal audit mandate',
                    'Internal audit charter requirements and board approval',
                    'Assurance and advisory services, and the types of each',
                    'Threats to internal audit independence',
                    "The IIA's Three Lines Model and safeguards for first- and second-line work",
                ],
            },
            {
                title: 'Section B: Ethics and Professionalism (20%)',
                bullets: [
                    'Integrity and professional courage',
                    'Objectivity, conflicts of interest and disclosing impairments',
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
        cta: 'Reserve a Seat in the Next IAP Batch',
        sources: [{ label: 'The IIA, IAP syllabus (V2.09.2024)', url: 'https://www.theiia.org/globalassets/site/certifications/internal-audit-practitioner/iap-syllabus-final.pdf' }],
    },

    preparation: {
        heading: 'Six Steps for *IAP Exam Preparation* Bahrain Candidates Can Follow',
        intro: 'For most people this is their first professional exam. IAP exam preparation Bahrain students and new joiners can keep up comes down to six habits:',
        points: [
            { title: 'Apply, then fix a test date', text: 'You have 90 days to complete the application and two years from approval to pass, and each registration lasts 180 days. Book a Pearson VUE slot and plan backwards.' },
            { title: 'Master the language of audit', text: 'Mandate, charter, assurance, advisory, independence: Section A alone is 35% of the exam. Precise vocabulary makes scenario questions much easier.' },
            { title: 'Use your Friday–Saturday weekend', text: 'Our online IAP course Bahrain learners join runs as weekend live classes with recordings, so university exams or a busy work month do not set you back.' },
            { title: 'Practise at exam speed', text: '125 questions in 150 minutes gives you about 72 seconds each, with no penalty for wrong answers. Time every mock test you take.' },
            { title: 'Connect topics to Bahraini workplaces', text: "Link each control or fraud scheme to something familiar: a VAT invoice check, a KYC file, an Islamic bank's Shari'a review. Exam scenarios read more easily that way." },
            { title: 'Pick English or Arabic early', text: 'The IAP exam is offered in Arabic. The Arabic CIA exams move to the 2025 syllabus on 28 December 2026, so confirm the version for your date and study from matching material.' },
        ],
        cta: 'Build My IAP Study Schedule',
    },

    salary: {
        heading: 'First-Job *Salaries* an IAP Can Help You Reach in Bahrain',
        intro: 'There is no recruiter guide with Bahrain entry-level audit tables. Robert Walters reports Bahrain pay as closely comparable to the UAE, so these are Cooper Fitch\'s UAE monthly ranges, converted to dinars:',
        table: {
            columns: ['Role', 'Employer type', 'Survey range (AED/month)', 'Approx. BHD/month'],
            rows: [
                ['Audit Associate', 'Audit and advisory firms', '8,000 – 13,000', '820 – 1,330'],
                ['Audit Senior Associate', 'Audit and advisory firms', '14,000 – 19,000', '1,430 – 1,950'],
                ['Risk Consulting Associate', 'Audit and advisory firms', '13,000 – 16,000', '1,330 – 1,640'],
                ['Internal Auditor', 'Large local groups, MNCs and SMEs', '11,000 – 16,000', '1,130 – 1,640'],
                ['Compliance Officer (KYC, onboarding, CDD)', 'Banks and financial services', '16,000 – 23,000', '1,640 – 2,350'],
                ['Operational Risk Analyst', 'Banks and financial services', '17,000 – 21,000', '1,740 – 2,150'],
            ],
        },
        note: 'Ranges are basic salary plus fixed allowances, excluding bonuses, and describe the UAE market; treat the BHD column as a regional benchmark. Neither guide isolates an IAP premium. The IAP helps a graduate or career changer get shortlisted; pay rises most with experience and, later, the CIA.',
        sources: [
            { label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 },
            { label: 'Robert Walters, Middle East Salary Survey 2026', url: RW_2026 },
        ],
    },

    examStructure: {
        heading: 'IAP Exam Format: *Questions, Timing and Pass Mark*',
        intro: 'You sit one computer-based multiple-choice exam, the same exam as CIA Part 1.',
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
            "The IIA's March 2026 candidate handbook describes delivery at Pearson VUE test centres only, so plan to sit in person. Use the Pearson VUE locator to check current IIA availability in Bahrain before booking.",
            'A pass report simply says you passed. A fail report shows your score and the syllabus areas to work on.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'The *IAP Certification Cost* in Bahrain, in Dinars',
        intro: "The IIA charges Bahrain candidates its standard USD prices. These are the IAP certification fees in Bahrain at the dinar's fixed peg of BHD 0.376 per dollar:",
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ BHD 45)', 'USD 240 (≈ BHD 90)', 'USD 45 (≈ BHD 17)'],
                ['IAP exam', 'USD 310 (≈ BHD 117)', 'USD 445 (≈ BHD 167)', 'USD 165 (≈ BHD 62)'],
                ['Total', 'USD 430 (≈ BHD 162)', 'USD 685 (≈ BHD 258)', 'USD 210 (≈ BHD 79)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75 (≈ BHD 28)', 'USD 75 (≈ BHD 28)', 'USD 75 (≈ BHD 28)'],
                ['GPC IAP course fees in Bahrain', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: the application rises to USD 145 for members and USD 195 for non-members, and the exam to USD 355 and USD 475. Student prices stay at USD 45 and USD 165.',
            'Bahrain charges VAT at 10%, and The IIA says applicable taxes may be collected under local law, so check the total at checkout.',
            "Student pricing needs enrolment in at least 6 semester hours and approved documents. Member prices need IIA membership; compare the IIA Bahrain Chapter's membership fee with the saving.",
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'The IIA, Bahrain Chapter', url: 'https://www.theiia.org/en/chapters/international/bahrain/' },
        ],
    },

    comparison: {
        heading: 'IAP, CIA or CISA: Where Should a *New Auditor in Bahrain* Start?',
        intro: 'Early in your career, the useful question is which credential you can earn now and which you are working towards.',
        table: {
            columns: ['', 'IAP', 'CIA', 'CISA'],
            rows: [
                ['Awarding body', 'The IIA', 'The IIA', 'ISACA'],
                ['What it shows', 'Foundational internal audit knowledge', 'Full internal audit competence, up to leading a function', 'IT audit, controls and information security'],
                ['Exams', '1 exam (CIA Part 1)', '3 parts (Part 1 waived for active IAP holders)', '1 exam'],
                ['To get started', 'Government-issued photo ID', 'A degree, an active IAP or 5 years of audit experience', 'No entry requirement to sit the exam'],
                ['Experience to be certified', 'None', '1–5 years, depending on education', '5 years in IS audit, control or security (some waivers)'],
                ['Early-career fit in Bahrain', 'Students, graduates, trainees and staff without a degree', 'The next step once you have audit experience', 'Later, if your audits move towards systems and cyber'],
            ],
        },
        verdict: 'Starting out, or switching into audit from finance or compliance? Begin with the IAP: it needs no experience, costs far less and counts as CIA Part 1. Move on to the CIA once you have audit experience, and keep the CISA in mind if your work turns towards technology.',
    },

    whyGpc: {
        heading: 'Why New Auditors in Bahrain Choose *GPC*',
        points: [
            { title: 'IIA India Authorized Learning Partner', text: 'GPC is an IIA India Authorized Learning Partner for the IAP and the CIA, and was named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'A mentor who has passed the exams', text: 'Arpit Garg (CA, CIA, CISA) has mentored 1,500+ professionals over 6+ years and teaches the reasoning behind each answer.' },
            { title: 'Weekend classes, recorded', text: 'Our IAP online training in Bahrain runs as weekend live classes, and every topic is recorded for weeks when work or university gets busy.' },
            { title: 'Study material that does not expire', text: 'Recorded sessions, PPT notes and MCQs stay on your LMS with no validity period, alongside mock tests and MCQ discussions.' },
            { title: 'Support until you clear', text: 'You get end-to-end support until you pass the IAP exam, including doubt-resolution sessions along the way.' },
            { title: 'A clear route to the CIA', text: 'When you are ready for CIA Parts 2 and 3, the same mentor teaches them, so your preparation continues without a restart.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About *IAP Training* in Bahrain',
        paragraph: 'Tell us whether you are studying, newly graduated or already working, and we will share the next batch dates, the IAP course fees in Bahrain and a study plan that fits your schedule.',
    },

    testimonials: {
        heading: 'What Learners *Mentored by Arpit Garg* Say',
        paragraph: 'Professionals on The IIA certification path with GPC, including an auditor at Grant Thornton Bahrain.',
    },

    finalCta: {
        heading: 'Take Your First Step into *Internal Audit* in Bahrain',
        paragraph: 'Ask for the batch calendar, programme fee and a study plan that fits your job or degree. One call with our advisors will show whether the IAP is your right first step.',
        cta: 'Get My IAP Study Plan',
    },

    faqs: [
        {
            question: 'What is the total IAP certification cost in Bahrain?',
            answer: "The IIA's application and exam fees total USD 685 (≈ BHD 258) for non-members, USD 430 (≈ BHD 162) for members and USD 210 (≈ BHD 79) for approved students. Add your training fee and any VAT to get the full IAP certification cost in Bahrain.",
        },
        {
            question: 'Are IAP certification fees in Bahrain lower for students?',
            answer: 'Yes. Students pay USD 45 to apply and USD 165 for the exam, about BHD 79 in total, if they study at least 6 semester hours and The IIA approves their documents. These student IAP certification fees in Bahrain are unchanged in the published 2027 prices.',
        },
        {
            question: 'What are the IAP course fees in Bahrain at GPC?',
            answer: 'Our advisors share the current IAP course fees in Bahrain with everything included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button to request them.',
        },
        {
            question: 'Should I take the IAP or go straight to the CIA?',
            answer: 'Take the IAP first if you have no degree or no audit experience yet; it is CIA Part 1, so nothing is lost. If you already have a degree and audit experience, apply for the CIA directly.',
        },
        {
            question: 'Does passing the IAP waive CIA Part 1?',
            answer: 'Yes. An active IAP waives CIA Part 1, so you sit only Parts 2 and 3, and it admits you to the CIA programme without a degree. Keep it active with 20 CPE hours a year, because the waiver applies only to active holders.',
        },
        {
            question: 'Can I sit the IAP exam online from Bahrain?',
            answer: "You can prepare online, but the exam is taken in person. The IIA's current handbook describes delivery at Pearson VUE test centres, so combine IAP online training in Bahrain with a booked test-centre seat.",
        },
        {
            question: 'Can I take the IAP exam in Arabic?',
            answer: 'Yes, Arabic is one of the IAP exam languages. The Arabic CIA exams move to the 2025 syllabus on 28 December 2026, so confirm the version for your date and use matching material.',
        },
        {
            question: 'Can Bahraini nationals get Tamkeen support for the IAP?',
            answer: "Tamkeen runs programmes that can support recognised professional qualifications for Bahrainis, but covered certificates and approved providers are set by Tamkeen and change over time. Check Tamkeen's current rules before you pay; this page does not imply any Tamkeen approval.",
        },
        {
            question: 'Is the IAP worth it in Bahrain, and how long does it take?',
            answer: 'For a newcomer, usually yes: it supports applications for audit associate, internal auditor or compliance roles. You get two years from approval, and an online IAP course Bahrain learners follow at weekends makes a few months of steady study realistic. An IAP course in Bahrain is also the cheapest way to clear CIA Part 1.',
        },
        {
            question: 'How do I choose the best IAP training provider in Bahrain?',
            answer: "Whether you compare an online programme or a classroom IAP training institute in Bahrain, check IIA learning-partner status, the syllabus version, who teaches live, access to recordings and MCQs, and a clear split between IIA fees and the provider's fee. Those answers matter more than any 'best IAP training provider in Bahrain' label, and apply to every IAP certification course Bahrain institutes advertise.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "IAP course in Bahrain from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in Bahrain",
        prerequisites: "None. The IIA asks for no degree and no work experience, only a valid government-issued photo ID and an approved application.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for Bahrain",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Bahrain',
            },
        ],
    },
};

export default iapBahrain;
