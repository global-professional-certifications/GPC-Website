import type { LocationPageContent } from '../types';

/*
 * IAP (Internal Audit Practitioner) course in Kuwait.
 *
 * Facts checked 2026-12-04 against:
 *  - theiia.org: the same IAP facts as iap-uae.ts (no degree or experience,
 *    government photo ID, 90 days to complete the application, 2-year window,
 *    125 MCQs in 150 minutes, 600 on a 250–750 scale, Pearson VUE test centres
 *    only, Arabic offered, 20 CPE hours a year from 2026, CIA Part 1 waiver for
 *    active holders, syllabus V2.09.2024, current and 2027 pricing, Arabic CIA
 *    moving to the 2025 syllabus on 28 Dec 2026).
 *  - Country facts reused from cia-kuwait.ts: CMA Executive Bylaws (internal
 *    audit function in every listed company; Internal Audit Officer a
 *    CMA-registered position), CBK bank governance rules, State Audit Bureau
 *    (Law 30/1964), CBK Shariah supervisory instructions (internal and external
 *    Shariah audit), 15% DMTT (Decree-Law 157/2024), no VAT, Friday–Saturday
 *    weekend, USD/KWD ≈ 0.311, IIA Kuwait chapter page.
 *  - Salaries: Paylab Kuwait (junior accountant: 314–969 KWD gross monthly,
 *    middle 80%; internal auditor, banking: 605–1,683 KWD) and Payscale Kuwait
 *    (internal audit manager, shown only as the next step). No credible Kuwait
 *    figures found for junior compliance officers, so none are given.
 * GPC claims match iap-uae.ts (IIA India Authorized Learning Partner for CIA
 * and IAP, Shining Star award, Arpit Garg, LMS with no validity period, weekend
 * live classes, support until learners clear, 200+ CIAs in 18 months). No
 * Gleim claim, no GPC office in Kuwait and no named learners.
 */

const IIA_IAP = 'https://www.theiia.org/en/certifications/iap/';
const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_HANDBOOK = 'https://www.theiia.org/globalassets/site/certifications/certification-candidate-handbook.pdf';

const iapKuwait: LocationPageContent = {
    slug: 'internal-audit-practitioner-iap-kuwait',
    course: 'iap',
    country: 'Kuwait',
    countryCode: 'kw',

    seo: {
        title: 'IAP Course in Kuwait | IAP Training, Fees in KWD | GPC',
        description: 'IAP course in Kuwait for students, graduates and career changers: live online IAP training, IIA fees in KWD, eligibility, the CIA Part 1 waiver, entry-level pay and exam tips.',
        keywords: [
            'IAP course in Kuwait',
            'IAP training in Kuwait',
            'IAP certification course Kuwait',
            'IAP exam preparation Kuwait',
            'IAP training institute in Kuwait',
            'IAP certification fees in Kuwait',
            'Best IAP training provider in Kuwait',
            'IAP course fees in Kuwait',
            'IAP online training in Kuwait',
            'IAP certification cost in Kuwait',
            'Online IAP course Kuwait',
        ],
    },

    hero: {
        h1: 'An *IAP Course in Kuwait* to Start Your Audit Career',
        intro: "Every listed company in Kuwait must keep an internal audit function, yet most graduate roles still ask for proof you understand the work. Our IAP course in Kuwait helps you earn The IIA's entry-level credential first, with weekend live classes, recorded lessons and MCQ practice, so you pass the 125-question exam and arrive at interviews with CIA Part 1 done.",
        cta: 'Talk to an IAP Advisor',
    },

    whatIs: {
        heading: 'Understanding the *IAP certification*',
        paragraph: "The Internal Audit Practitioner (IAP) is The IIA's foundation-level designation: pass one exam, identical to CIA Part 1, with no degree or audit experience needed.",
    },

    fit: {
        heading: 'Is the *IAP* the Right First Step in Kuwait?',
        intro: 'The IAP is designed for the start of an audit career. Before you sign up for IAP training in Kuwait, check whether one of these describes you:',
        bullets: [
            'You are studying accounting, finance or business at a university in Kuwait and want your CV to say internal audit, not only accounting.',
            'You have just graduated and are applying for trainee roles in the internal audit unit of a bank, a Boursa Kuwait-listed company or an audit firm in Kuwait City.',
            'You work in accounts, treasury or tax and keep being asked to support control reviews, for example as large multinational groups adapt to the 15% Domestic Minimum Top-up Tax.',
            'You are in compliance, AML or Shariah review at a conventional or Islamic bank and want to move into internal audit, where the career path runs further.',
            'You joined a ministry or state-owned company and your work is reviewed by the State Audit Bureau, so you want to understand audit from the auditor\'s side.',
            'You have no university degree. An active IAP is how The IIA lets you enter the CIA programme without one.',
            'Skip it if you already hold a degree and the audit experience the CIA requires. Apply for the CIA directly: the IAP exam is CIA Part 1, so you would sit it either way.',
        ],
        cta: 'Check If the IAP Suits Me',
    },

    eligibility: {
        heading: 'Who Can Apply for the *IAP* from Kuwait',
        intro: 'There is no degree or experience requirement. Kuwait applicants need a valid government-issued photo ID and an application approved by The IIA.',
        table: {
            columns: ['Your situation', 'Can you take the IAP?', 'What comes next'],
            rows: [
                ['University student, any major', 'Yes; student pricing if you study at least 6 semester hours and The IIA approves your documents', 'IAP now, then the CIA once you have a degree and experience, with Part 1 done'],
                ['New graduate, no audit experience', 'Yes, with photo ID', "CIA Parts 2 and 3, then 2 years' internal audit or related work to certify with a bachelor's"],
                ['Working professional without a degree', 'Yes, with photo ID', 'An active IAP admits you to the CIA programme; certification then needs 5 years of experience'],
                ['Accountant, compliance or risk officer', 'Yes, with photo ID', 'Compliance, risk, external audit and internal control roles count towards CIA experience'],
                ['Degree holder with 1–2 years in audit', 'Yes, though rarely needed', 'Apply for the CIA directly; Part 1 is the same exam'],
            ],
        },
        note: 'You have 90 days to complete the application and two years from approval to pass. From 2026, IAP holders earn 20 CPE hours a year to stay active, and only an active IAP carries the CIA Part 1 waiver.',
    },

    whyNotGeneric: {
        heading: 'Why the *IAP* Beats a Short Audit Workshop in Kuwait',
        paragraphs: [
            "Kuwait has built internal audit into its rules. The Capital Markets Authority's Executive Bylaws require every listed company to have an internal audit function, the Central Bank of Kuwait sets governance rules for banks, and the State Audit Bureau reviews entities in which the state holds at least half the capital. Those teams hire juniors who already understand independence, charters and the Three Lines Model.",
            'A workshop certificate shows attendance. The IAP shows you passed a 125-question, proctored IIA exam on the Global Internal Audit Standards, ethics, governance, risk, control and fraud, and holders can opt in to The IIA Certification Registry so an employer can check.',
            'It also keeps paying off. The IAP is CIA Part 1, so if you continue to the CIA you start with one of three exams already passed, while a short course is forgotten once the certificate is filed.',
        ],
    },

    accreditation: {
        heading: 'GPC and *The IIA*: Our Learning Partnership',
        paragraph: "Global Professional Certifications is an IIA India Authorized Learning Partner for both the IAP and the CIA. Our IAP programme follows The IIA's current IAP syllabus, which matches CIA Part 1, and runs on our own LMS with recorded lessons, PPT notes and MCQs that never expire, plus mock tests, MCQ discussions and weekend live classes led by a mentor.",
        whyItMatters: "Why it matters: a learning partner is expected to teach what The IIA examines today. The IAP syllabus is public, so put any IAP training institute in Kuwait to the test: ask which syllabus version it teaches and whether its questions cover all four sections in the right proportions.",
    },

    syllabus: {
        heading: 'Four Sections of the *IAP Syllabus*',
        intro: "The IAP exam follows The IIA's IAP syllabus (version 2.09.2024), aligned to the Global Internal Audit Standards and identical to CIA Part 1. Any IAP certification course Kuwait candidates take should teach this version. Each section's weighting is shown in brackets:",
        parts: [
            {
                title: 'Section A: Foundations of Internal Auditing (35%)',
                bullets: [
                    'The Purpose of Internal Auditing and the mandate',
                    'What an internal audit charter must contain and who approves it',
                    'Assurance and advisory services, and how they differ',
                    'Threats to independence',
                    "The IIA's Three Lines Model and safeguards for first- and second-line roles",
                ],
            },
            {
                title: 'Section B: Ethics and Professionalism (20%)',
                bullets: [
                    'Integrity and professional courage',
                    'Objectivity, conflicts of interest and disclosing impairments',
                    'Knowledge, skills and competencies',
                    'Due professional care and professional scepticism',
                    'Confidentiality and the proper use of information',
                ],
            },
            {
                title: 'Section C: Governance, Risk Management and Control (30%)',
                bullets: [
                    'Governance and the roles of the board and management',
                    'Culture, the control environment and compliance issues',
                    'Risk types, risk appetite and risk management',
                    'Preventive, detective and corrective controls',
                    'Control frameworks and control design',
                ],
            },
            {
                title: 'Section D: Fraud Risks (15%)',
                bullets: [
                    'The fraud triangle and common schemes',
                    'Fraud risk in planning and red flags',
                    'Fraud controls, from segregation of duties to whistleblowing lines',
                    "Internal audit's role in fraud investigations",
                ],
            },
        ],
        cta: 'Ask About the Next IAP Batch',
        sources: [{ label: 'The IIA, IAP syllabus (V2.09.2024)', url: 'https://www.theiia.org/globalassets/site/certifications/internal-audit-practitioner/iap-syllabus-final.pdf' }],
    },

    preparation: {
        heading: '*IAP Exam Preparation* Kuwait: Six Steps for First-Timers',
        intro: 'For most candidates this is the first professional exam they sit. IAP exam preparation Kuwait students and new joiners can keep up comes down to six habits:',
        points: [
            { title: 'Apply, then pick a test date', text: 'You have 90 days to complete the application and two years from approval to pass, and each registration lasts 180 days. Choose a Pearson VUE date first and work backwards.' },
            { title: 'Master Section A early', text: 'Foundations of Internal Auditing is 35% of the exam. Once terms like mandate, charter, assurance and independence are precise, scenario questions become far easier.' },
            { title: 'Fit study to the Friday–Saturday weekend', text: 'Our online IAP course Kuwait learners join runs as weekend live classes, all recorded, so exams at university or a busy month at work never cost you a topic.' },
            { title: 'Train at exam speed', text: '125 questions in 150 minutes allows about 72 seconds each, and wrong answers carry no penalty. Time every mock and leave nothing blank.' },
            { title: 'Link topics to Kuwaiti workplaces', text: 'Picture a CMA-regulated audit committee, a bank KYC file, a Shariah audit observation or a State Audit Bureau query. Fraud and control questions read more naturally that way.' },
            { title: 'Decide English or Arabic now', text: 'The IAP is offered in Arabic. The IIA moves the Arabic CIA exams to the 2025 syllabus on 28 December 2026, so confirm the version for your exam date and study from matching material.' },
        ],
        cta: 'Plan My IAP Study Schedule',
    },

    salary: {
        heading: 'Entry-Level *Pay* an IAP Holder Can Aim For in Kuwait',
        intro: 'The IAP is a starting credential, so the useful question is which first roles it helps you win. Gulf recruiter guides publish no Kuwait figures for these roles, so the ranges below come from self-reported salary databases:',
        table: {
            columns: ['Role', 'Source and basis', 'Approx. monthly pay (KWD)'],
            rows: [
                ['Junior Accountant', 'Paylab Kuwait: gross monthly pay, middle 80% of reports', '314 – 969'],
                ['Internal Auditor (banking)', 'Paylab Kuwait: gross monthly pay, middle 80% of reports', '605 – 1,683'],
                ['Internal Audit Manager (a later step)', 'Payscale Kuwait: annual base of KWD 15,000–22,000 (25th–75th percentile), divided by 12', '1,250 – 1,830'],
            ],
        },
        note: 'Paylab shows gross pay reported by employees; Payscale shows base salary only. Neither isolates an IAP premium, so treat the IAP as what gets you shortlisted for an audit role, not as a pay rise in itself. Pay rises most once you add experience and, later, the CIA.',
        sources: [
            { label: 'Paylab Kuwait, Junior Accountant', url: 'https://www.paylab.com/kw/salaryinfo/economy-finance-accountancy/junior-accountant?lang=en' },
            { label: 'Paylab Kuwait, Internal Auditor (banking)', url: 'https://www.paylab.com/kw/salaryinfo/banking/internal-auditor' },
            { label: 'Payscale, Internal Auditing Manager salary in Kuwait', url: 'https://www.payscale.com/research/KW/Job=Internal_Auditing_Manager/Salary' },
        ],
    },

    examStructure: {
        heading: 'How the *IAP Exam* Is Set and Scored',
        intro: 'You sit one computer-based multiple-choice exam, the same exam as CIA Part 1.',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '125 multiple-choice questions'],
                ['Time', '150 minutes'],
                ['Passing score', '600 on a 250–750 scale'],
                ['Delivery', 'Pearson VUE test centres'],
                ['Languages', 'English, Arabic and 14 other languages'],
                ['Results', 'Within 3 weeks of your exam'],
                ['Retakes', 'After 30 days with a new registration; up to 8 attempts in your programme window'],
                ['Programme window', '2 years from approval; each registration valid for 180 days'],
            ],
        },
        notes: [
            "The IIA's March 2026 candidate handbook lists delivery at Pearson VUE test centres only, so plan to sit in person. Pearson VUE has authorised centres in Kuwait, but not every centre offers IIA exams, so check the locator before booking.",
            'A pass report confirms you passed without a number; a fail report shows your score and the areas to strengthen.',
        ],
        sources: [
            { label: 'The IIA, Internal Audit Practitioner', url: IIA_IAP },
            { label: 'The IIA, Certification Candidate Handbook', url: IIA_HANDBOOK },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'What the *IAP Certification Cost* in Kuwait Comes To',
        intro: 'The IIA charges Kuwait candidates its global USD prices. These are the IAP certification fees in Kuwait, with approximate KWD at 0.311 per USD (late-2026 market rate):',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member', 'Student'],
            rows: [
                ['IAP application', 'USD 120 (≈ KWD 37)', 'USD 240 (≈ KWD 75)', 'USD 45 (≈ KWD 14)'],
                ['IAP exam', 'USD 310 (≈ KWD 96)', 'USD 445 (≈ KWD 138)', 'USD 165 (≈ KWD 51)'],
                ['Total', 'USD 430 (≈ KWD 134)', 'USD 685 (≈ KWD 213)', 'USD 210 (≈ KWD 65)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75 (≈ KWD 23)', 'USD 75 (≈ KWD 23)', 'USD 75 (≈ KWD 23)'],
                ['GPC IAP course fees in Kuwait', 'Shared by our advisors', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: the application rises to USD 145 for members and USD 195 for non-members, and the exam to USD 355 and USD 475. Student prices stay at USD 45 and USD 165.',
            'Student pricing needs enrolment in at least 6 semester hours and approved documents. A retake needs a new registration at the full exam fee.',
            'Kuwait has no VAT, but The IIA notes that applicable local taxes may be collected at checkout.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'The IIA, Kuwait chapter', url: 'https://www.theiia.org/en/chapters/international/kuwait/' },
        ],
    },

    comparison: {
        heading: 'IAP, CIA or CISA: Where Should a *Kuwait Graduate* Start?',
        intro: 'Early in your career, the real choice is between what you can earn now and what you are working towards.',
        table: {
            columns: ['', 'IAP', 'CIA', 'CISA'],
            rows: [
                ['Awarding body', 'The IIA', 'The IIA', 'ISACA'],
                ['What it shows', 'Foundational internal audit knowledge', 'Full internal audit competence, up to leading a function', 'IT audit, control and information security skills'],
                ['Exams', '1 exam (CIA Part 1)', '3 parts (Part 1 waived for active IAP holders)', '1 exam'],
                ['To apply', 'Government-issued photo ID', 'A degree, an active IAP or 5 years of audit experience', 'No entry requirement to sit the exam'],
                ['Experience to certify', 'None', '1–5 years, depending on education', '5 years in IS audit, control or security (some waivers)'],
                ['Early-career fit in Kuwait', 'Students, graduates and people moving into audit', 'The next step once you have audit experience', 'Later, if your audits turn to systems and cyber'],
            ],
        },
        verdict: 'Students, recent graduates and people moving across from accounts or compliance should start with the IAP: it costs less, needs no experience and counts as CIA Part 1. Move on to the CIA once you have audit experience, and keep the CISA in mind if your work turns towards technology.',
    },

    whyGpc: {
        heading: 'Why Learn the IAP with *GPC*',
        points: [
            { title: 'IIA India Authorized Learning Partner', text: 'GPC is an authorised learning partner for the IAP and the CIA, and was named Best Performing Learning Partner (Shining Star) by The IIA India, Delhi Branch, in 2026.' },
            { title: 'Mentored by Arpit Garg', text: 'Arpit Garg (CA, CIA, CISA) has mentored 1,500+ professionals over 6+ years and teaches the reasoning behind each question, not just the answer.' },
            { title: 'Weekend live classes, all recorded', text: 'Our IAP online training in Kuwait runs live at weekends, and every topic is recorded so you can catch up after exams or late shifts.' },
            { title: 'Study material that does not expire', text: 'Recorded sessions, PPT notes and MCQs stay on our LMS with no validity period, with mock tests and MCQ discussions alongside.' },
            { title: 'Support until you clear', text: 'Enrolled learners get end-to-end support until they pass the IAP, including doubt-resolution sessions.' },
            { title: 'A clear route to the CIA', text: 'The same mentor teaches CIA Parts 2 and 3 when you are ready, and 200+ professionals earned their CIA in 18 months after learning with GPC.' },
        ],
    },

    enquiry: {
        heading: 'Ask About *IAP Training* in Kuwait',
        paragraph: 'Tell us whether you are studying, newly graduated or already working, and we will send batch dates, the IAP course fees in Kuwait and a study plan for your IAP training in Kuwait.',
    },

    testimonials: {
        heading: 'Learners *Mentored by Arpit Garg* Share Their Experience',
        paragraph: 'Professionals on The IIA certification path with GPC, including auditors working across the Gulf.',
    },

    finalCta: {
        heading: 'Take Your First *Audit Credential* from Kuwait',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your job or studies. One call with our advisors tells you if the IAP is the right first move for you.',
        cta: 'Get My IAP Study Plan',
    },

    faqs: [
        {
            question: 'What is the total IAP certification cost in Kuwait?',
            answer: "The IIA's application and exam fees total USD 685 (≈ KWD 213) for non-members, USD 430 (≈ KWD 134) for IIA members and USD 210 (≈ KWD 65) for approved students. Training is separate, so add your provider's fee to reach the full IAP certification cost in Kuwait.",
        },
        {
            question: 'Are there student IAP certification fees in Kuwait?',
            answer: 'Yes. Students pay USD 45 to apply and USD 165 for the exam if they are enrolled in at least 6 semester hours and The IIA approves their documents. These student IAP certification fees in Kuwait stay the same under the published 2027 prices.',
        },
        {
            question: 'What are the IAP course fees in Kuwait at GPC?',
            answer: 'Our advisors share the current IAP course fees in Kuwait and what is included: weekend live classes, recordings, PPT notes, MCQs, mock tests and mentor support. Use the Get Started button on this page to request them.',
        },
        {
            question: 'Should I take the IAP or go straight to the CIA?',
            answer: 'Without a degree or audit experience, start with the IAP; it is the same exam as CIA Part 1, so nothing is wasted. If you already have a degree and audit experience, apply for the CIA directly.',
        },
        {
            question: 'Does an active IAP waive CIA Part 1?',
            answer: 'Yes. Active IAP holders sit only CIA Parts 2 and 3, and can enter the CIA programme without a degree, though CIA certification still needs experience. Earn 20 CPE hours a year to keep the IAP active, because the waiver depends on it.',
        },
        {
            question: 'Can I sit the IAP exam online from Kuwait?',
            answer: "You can study online, but the exam is taken in person. The IIA's current handbook lists Pearson VUE test centres only, so you prepare through IAP online training in Kuwait and book a centre that offers IIA exams.",
        },
        {
            question: 'Can I take the IAP exam in Arabic?',
            answer: 'Yes. Arabic is one of the IAP exam languages. Because The IIA moves the Arabic CIA exams to the 2025 syllabus on 28 December 2026, check the syllabus version for your exam date and use matching study material.',
        },
        {
            question: 'How long does the IAP take?',
            answer: 'The IIA gives you two years from approval, and each registration is valid for 180 days. Most candidates fix a date and plan backwards; an online IAP course Kuwait learners follow at weekends makes that realistic alongside work or university.',
        },
        {
            question: 'Is the IAP worth it in Kuwait?',
            answer: 'For someone starting out, usually yes. Listed companies, banks and state entities all run internal audit units, and the IAP helps you stand out for their trainee and junior roles. An IAP course in Kuwait is also the cheapest way to get one of the three CIA exams behind you.',
        },
        {
            question: 'How do I find the best IAP training provider in Kuwait?',
            answer: "Whether you compare online programmes or an IAP training institute in Kuwait with a classroom, check five things: IIA learning-partner status, the current IAP syllabus, who teaches the live classes, access to recordings and MCQs, and a clear split between IIA fees and the provider's fee. That says more than any 'best IAP training provider in Kuwait' label, and applies to every IAP certification course Kuwait institutes advertise.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "IAP course in Kuwait from an IIA India Authorized Learning Partner: live weekend classes online, recorded lessons and MCQ practice for The IIA's 125-question entry-level exam, which also counts as CIA Part 1.",
        audience: "Students, recent graduates and career changers starting out in internal audit in Kuwait",
        prerequisites: "None. The IIA asks for no degree and no work experience, only a valid government-issued photo ID and an approved application.",
        instances: [
            {
                key: 'online',
                name: "IAP Online Live Weekend Batch for Kuwait",
                description: "Live weekend classes online with recorded lessons, PPT notes and MCQs on the GPC LMS, plus mock tests and MCQ discussions.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Kuwait',
            },
        ],
    },
};

export default iapKuwait;
