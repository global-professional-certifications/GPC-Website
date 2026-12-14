import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in the UK.
 *
 * Built from iap-uae.ts (same sections and wording); UAE-only facts swapped
 * for UK equivalents.
 *
 * Facts checked 2026-12-14 against:
 * - theiia.org IAP page, IAP syllabus PDF V2.09.2024, Certification Candidate
 *   Handbook (March 2026), scoring, pricing and 2027 pricing pages (as for
 *   iap-uae.ts, checked 2026-12-03). The IAP is offered in 16 languages
 *   (English plus 15 others).
 * - charterediia.org Internal Audit Practitioner page: UK requirements list
 *   a government-issued ID, an IIA Global application and active student
 *   Chartered IIA UK membership; 2 years' experience recommended; membership
 *   £254 a year plus £148 one-off application fee (VAT exempt); IAP fees paid
 *   in USD to IIA Global.
 * - FCA Handbook SYSC 6.2; FRC UK Corporate Governance Code 2024 (Provision
 *   29); GOV.UK, Global Internal Audit Standards in the UK Public Sector from
 *   1 April 2025.
 * - GOV.UK, failure to prevent fraud offence in force 1 September 2025.
 * - UK VAT e-invoicing mandatory for B2B and B2G invoices from April 2029
 *   (announced at Budget 2025; EY Global Tax News, 3 Dec 2025).
 * - Hays UK Salary & Recruiting Trends 2026, Accountancy & Finance:
 *   Internal audit (p. 19) and Risk and compliance (p. 20) tables.
 * - GBP/USD around 1.30 in early December 2026 (Pound Sterling Live), so
 *   GBP figures use £0.77 per US dollar.
 * GPC claims come from content already published on this site: IIA India
 * Authorized Learning Partner for CIA and IAP, Arpit Garg (CA, CIA, CISA,
 * 6+ years, 1,500+ mentored), weekend live classes or recordings, LMS with
 * recorded sessions, PPT notes and MCQs with no validity period, mock tests,
 * support until learners clear, 200+ CIAs in 18 months, IIA India (Delhi
 * Branch) Shining Star award. No Gleim claim for the IAP, no UK office and
 * no IAP testimonials are claimed.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';
const CHARTERED_IIA_IAP = 'https://charterediia.org/learning/internal-audit-practitioner/';
const HAYS_UK_AF_2026 = 'https://www.hays.co.uk/documents/d/global/hays-pdf-af-uksg26';

const iapUk: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-uk',
    course: 'iap',
    country: 'UK',
    countryCode: 'gb',

    seo: {
        title: 'IAP Course in UK | IAP Training, Fees & Exam Prep | GPC',
        description: 'IAP course in UK for graduates and career changers: live online IAP training, IIA fees in GBP, eligibility, the CIA Part 1 waiver, salaries and exam guidance.',
        keywords: [
            'IAP course in UK',
            'IAP training in UK',
            'IAP certification course UK',
            'IAP exam preparation UK',
            'IAP training institute in UK',
            'IAP certification fees in UK',
            'Best IAP training provider in UK',
            'IAP course fees in UK',
            'IAP online training in UK',
            'IAP certification cost in UK',
            'Online IAP course UK',
        ],
    },

    hero: {
        h1: '*IAP Course in UK* for Your First Internal Audit Role',
        intro: "Most junior internal audit roles in the UK ask for experience you cannot get without a first job. Our IAP course in UK helps graduates and career changers earn The IIA's entry-level credential first, with weekend live classes, recorded lessons and MCQ practice, so you can pass the 125-question exam and walk into interviews with CIA Part 1 already done.",
        cta: 'Talk to an IAP Advisor',
    },

    whatIs: {
        heading: 'What Is the *IAP Certification*?',
        paragraph: "The Internal Audit Practitioner (IAP) is The IIA's entry-level designation, earned by passing one exam, CIA Part 1, with no degree or experience required.",
    },

    fit: {
        heading: 'Is the *IAP* Right for You in the UK?',
        intro: 'The IAP is built for people at the start of an audit career. Before you commit to IAP training in UK, see whether one of these sounds like you:',
        bullets: [
            'You are a final-year student or recent graduate from a UK university and want something on your CV that says internal audit, not just accounting or business.',
            'You have joined a council, NHS body or government department whose internal audit service has followed the Global Internal Audit Standards in the UK Public Sector since 1 April 2025, and you want to learn them properly.',
            'You work in accounts payable, receivables or finance and keep getting pulled into controls work as large organisations review fraud controls under the failure to prevent fraud offence, and as VAT e-invoicing becomes mandatory from April 2029.',
            'You are a KYC or compliance officer at a bank and want to move into internal audit, where the work is broader and the career path leads further.',
            'You have no university degree. An active IAP is how The IIA lets you enter the CIA programme without one.',
            'You have just started your first in-house audit role and need to learn the Global Internal Audit Standards properly rather than pick them up piecemeal.',
            'It is probably not for you if you already hold a degree plus the experience the CIA needs. Go straight to the CIA: the IAP exam is CIA Part 1, so you would sit the same exam anyway.',
        ],
        cta: 'Check If the IAP Fits Me',
    },

    eligibility: {
        heading: '*IAP Eligibility* Requirements in the UK',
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
        note: 'You get 90 days to complete the application and two years from approval to pass the exam. From 2026, IAP holders must earn 20 CPE hours a year to stay active, and only an active IAP carries the CIA Part 1 waiver. In the UK, the Chartered IIA also lists active student membership among its IAP requirements and recommends 2 years of internal audit experience.',
    },

    whyNotGeneric: {
        heading: 'Why the *IAP* and Not a Generic Audit Course?',
        paragraphs: [
            'When a UK bank, audit firm or public body shortlists graduates for an audit role, a certificate of attendance from a two-day course says you sat in a room. The IAP says you passed a 125-question, proctored IIA exam on the Global Internal Audit Standards, ethics, risk, control and fraud. It is also checkable: IAP holders can opt in to The IIA Certification Registry.',
            'The demand is real. FCA rules expect many regulated firms to run an independent internal audit function, boards applying the UK Corporate Governance Code must now declare whether their material controls are effective, and public bodies apply the Global Internal Audit Standards in the UK Public Sector. Every one of those teams needs junior staff who already understand charters, independence and the Three Lines Model.',
            'Nothing you study is wasted. A generic short course ends when the course does, but the IAP is CIA Part 1. If you decide to go further, you start the CIA with one of three exams already behind you.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA*',
        paragraph: "Global Professional Certifications is an IIA India Authorized Learning Partner for both the CIA and the IAP. Our IAP programme follows The IIA's current IAP syllabus, the same content as CIA Part 1, and runs on our LMS: recorded lessons, PPT notes and MCQs with no validity limit, plus mock tests, MCQ discussions and weekend live classes with a mentor.",
        whyItMatters: "Why it matters: an authorised learning partner is expected to keep its teaching in line with what The IIA actually examines. The IIA publishes the IAP syllabus openly, so you can test any IAP training institute in UK against it: ask which syllabus version they teach and whether their question bank covers all four sections in the right proportions.",
    },

    syllabus: {
        heading: 'The IAP *Syllabus*: What the Exam Covers',
        intro: "The IAP exam follows The IIA's IAP syllabus (version 2.09.2024), aligned to the Global Internal Audit Standards and identical to CIA Part 1. Any IAP certification course UK candidates choose should teach this version. Weightings show how much of the exam each section carries:",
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
        heading: '*IAP Exam Preparation* in UK: Six Steps for First-Time Candidates',
        intro: 'For most candidates this is their first professional exam. Good IAP exam preparation UK candidates can follow alongside a job or final-year studies comes down to six things:',
        points: [
            { title: 'Apply early, then book a date', text: 'You have 90 days to finish the application and two years from approval to pass. Each exam registration lasts 180 days, so pick a Pearson VUE date and plan backwards from it.' },
            { title: 'Learn the vocabulary first', text: 'Charter, mandate, assurance, advisory, independence, objectivity: Section A alone is 35% of the exam. Once these terms are precise, scenario questions get much easier.' },
            { title: 'Use the weekend well', text: 'Our online IAP course UK learners join runs as weekend live classes, with recordings for weeks when work or exams get in the way, and an advisor confirms how batch timing falls in UK time. Keep weekday evenings for short MCQ sets.' },
            { title: 'Practise at exam pace', text: "125 questions in 150 minutes gives you about 72 seconds each, with no penalty for wrong answers. Time your mock tests, and consider The IIA's own CIA Part 1 practice questions." },
            { title: 'Tie topics to UK workplaces', text: 'Link each control or fraud scheme to something familiar: a VAT invoice check, a supplier bank-detail change, a KYC file, a fraud risk assessment. Exam scenarios are easier to read that way.' },
            { title: 'Sort out membership first', text: 'The Chartered IIA lists active student membership among its requirements for UK IAP candidates. Check its current terms before you apply, because membership also decides which IIA fees you pay.' },
        ],
        cta: 'Plan My IAP Study Schedule',
    },

    salary: {
        heading: 'Entry-Level *Salaries* an IAP Holder Can Target in the UK',
        intro: 'The IAP is an entry credential, so the useful question is which first roles it helps you compete for. These annual ranges come from the Hays UK Salary & Recruiting Trends 2026 guide:',
        table: {
            columns: ['Role', 'Region and sector', 'Annual range (£)', 'Typical (£)'],
            rows: [
                ['Junior Auditor', 'London, internal audit', '45,000 – 60,000', '50,000'],
                ['Junior Auditor', 'North West England, internal audit', '35,000 – 47,000', '41,000'],
                ['Junior Auditor', 'Scotland, internal audit', '33,000 – 43,000', '38,000'],
                ['Compliance/Risk Analyst', 'London, financial services', '35,000 – 50,000', '44,000'],
                ['Compliance/Risk Analyst', 'South, financial services', '35,000 – 55,000', '45,000'],
                ['Compliance Co-ordinator', 'London, financial services', '40,000 – 55,000', '48,000'],
            ],
        },
        note: 'Figures are annual salaries and exclude bonuses and benefits. The guide does not isolate an IAP premium: treat the IAP as what gets a graduate or career changer shortlisted for these roles, not as a pay rise in itself. Pay moves most once you add experience and, later, the CIA.',
        sources: [{ label: 'Hays, UK Salary & Recruiting Trends 2026: Accountancy & Finance', url: HAYS_UK_AF_2026 }],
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
                ['Languages', 'English and 15 other languages'],
                ['Results', 'Within 3 weeks of your exam date'],
                ['Retakes', 'After 30 days, with a new registration; up to 8 attempts within your programme window'],
                ['Programme window', '2 years from approval; each registration valid for 180 days'],
            ],
        },
        notes: [
            "The IIA's March 2026 candidate handbook describes delivery at Pearson VUE test centres only, so plan to sit the exam in person. Use the Pearson VUE locator to find a UK centre that currently offers IIA exams before booking.",
            'If you pass, your score report says so without a number. If you fail, it shows your score and the syllabus areas to improve.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*IAP Certification Cost* in UK',
        intro: 'The IIA bills UK candidates in US dollars. These are the IAP certification fees in UK, with approximate GBP at about £0.77 per US dollar (December 2026):',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ £92)', 'USD 240 (≈ £185)', 'USD 45 (≈ £35)'],
                ['IAP exam', 'USD 310 (≈ £239)', 'USD 445 (≈ £343)', 'USD 165 (≈ £127)'],
                ['Total', 'USD 430 (≈ £331)', 'USD 685 (≈ £527)', 'USD 210 (≈ £162)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75 (≈ £58)', 'USD 75 (≈ £58)', 'USD 75 (≈ £58)'],
                ['GPC IAP course fees in UK', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: the application becomes USD 145 for members and USD 195 for non-members, and the exam USD 355 and USD 475. Student prices stay at USD 45 and USD 165. Check theiia.org for the price on your registration date.',
            "Student pricing requires enrolment in at least 6 semester hours and prior approval of your documents. A retake needs a new exam registration at the full exam fee. Chartered IIA membership costs £254 a year plus a one-off £148 application fee (VAT exempt), and its pages quote slightly different dollar fees; the IIA price on the day you register applies.",
            'Taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'Chartered IIA, Internal Audit Practitioner', url: CHARTERED_IIA_IAP },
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
                ['Early-career fit in the UK', 'Students, graduates, career changers and staff without a degree', 'The next step once you have audit experience', 'Later, if your work turns to systems and cyber controls'],
            ],
        },
        verdict: 'If you are a student, a recent graduate or moving into audit from finance or compliance, start with the IAP: it is affordable, needs no experience and counts as CIA Part 1. Move on to the CIA once you have audit experience. Keep the CISA in mind for later if your audits turn towards technology.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'IIA India Authorized Learning Partner', text: 'GPC is an IIA India Authorized Learning Partner for both the IAP and the CIA, and was named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'A mentor who has done it', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years and teaches the concepts behind the questions.' },
            { title: 'Live or recorded, your choice', text: 'Our IAP online training in UK runs as weekend live classes, and every topic is also recorded, so a busy month at work or university does not set you back.' },
            { title: 'LMS with no expiry', text: 'Recorded sessions, PPT notes and MCQs stay in your LMS with no validity period, alongside mock tests and MCQ discussions.' },
            { title: 'Support until you pass', text: 'Enrol with us and get end-to-end support until you clear the IAP exam, with doubt-resolution sessions along the way.' },
            { title: 'A path that continues to the CIA', text: 'When you are ready for CIA Parts 2 and 3, the same mentor teaches them. 200+ professionals earned their CIA in 18 months after learning with GPC.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *IAP Course* in UK',
        paragraph: 'Tell us whether you are studying, newly graduated or already working, and we will share upcoming batch dates, the IAP course fees in UK and a study plan for your IAP training in UK.',
    },

    testimonials: {
        heading: 'What Learners *Mentored by Arpit Garg* Say',
        paragraph: 'Professionals on The IIA certification path with GPC, from India, the Gulf and beyond.',
    },

    finalCta: {
        heading: 'Start Your *Internal Audit Career* in the UK',
        paragraph: 'Get the batch calendar, programme fee and a study plan that fits your job or studies. One call with our advisors will tell you if the IAP is the right first step for you.',
        cta: 'Get My IAP Study Plan',
    },

    faqs: [
        {
            question: 'How much is the IAP certification cost in UK?',
            answer: "The IIA's fees total USD 685 (≈ £527) for non-members, USD 430 (≈ £331) for IIA members and USD 210 (≈ £162) for approved students, covering the application and the exam. Training is separate, so add your provider's fee to get the full IAP certification cost in UK.",
        },
        {
            question: 'What are the IAP certification fees in UK for students?',
            answer: 'Students pay USD 45 to apply and USD 165 for the exam, provided they are enrolled in at least 6 semester hours and The IIA has approved their documents. These student IAP certification fees in UK stay the same under the published 2027 prices.',
        },
        {
            question: 'What are the IAP course fees in UK at GPC?',
            answer: 'Our advisors share the current IAP course fees in UK along with what is included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button on this page to request them.',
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
            question: 'Can I take the IAP exam online from the UK?',
            answer: "You can prepare online, but the exam itself is taken in person. The IIA's current candidate handbook describes delivery at Pearson VUE test centres, so you study through IAP online training in UK and sit the exam at a Pearson VUE centre near you.",
        },
        {
            question: 'Do I need Chartered IIA membership for the IAP in the UK?',
            answer: 'The Chartered IIA, The IIA\'s UK and Ireland affiliate, lists active student membership among its IAP requirements, alongside a government-issued ID and an IIA Global application. Check its current terms before you register.',
        },
        {
            question: 'How long does it take to get the IAP?',
            answer: 'The IIA gives you two years from approval, and each exam registration lasts 180 days. Most candidates book a date first and work backwards. A structured online IAP course UK learners can follow on weekends makes that plan realistic alongside a job or degree. For IAP exam preparation UK candidates can manage alongside work, follow the six steps on this page.',
        },
        {
            question: 'Is the IAP worth it in the UK, and what jobs does it lead to?',
            answer: "For someone starting out, usually yes. It helps you compete for roles such as junior auditor, compliance analyst or compliance co-ordinator, which the Hays UK 2026 guide puts at roughly £33,000–60,000 a year depending on region. An IAP course in UK is also the cheapest way to get one of the three CIA exams behind you.",
        },
        {
            question: 'How do I choose the best IAP training provider in UK?',
            answer: "Whether you pick an online provider or an IAP training institute in UK with a classroom, check five things: IIA learning-partner status, teaching on the current IAP syllabus, who teaches the live classes, access to recordings and MCQs, and a clear split between IIA fees and the provider's fee. That tells you more than any 'best IAP training provider in UK' label, and it applies to any IAP certification course UK institutes advertise.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: "IAP course in UK from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in the UK",
        prerequisites: "None set by The IIA beyond a valid government-issued photo ID and an approved application. In the UK, the Chartered IIA also lists active student membership.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for UK",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Europe/London',
            },
        ],
    },
};

export default iapUk;
