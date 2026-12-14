import type { LocationPageContent } from '../types';

/*
 * CIA course in USA.
 *
 * Copy follows the CIA UAE page (cia-uae.ts), with the location changed and
 * every UAE-only fact replaced by its US equivalent.
 *
 * Facts checked 2026-12-14 against:
 *  - theiia.org: CIA page (eligibility, exam structure, languages incl.
 *    Spanish, 3-year programme, 180-day registrations), cia2025 syllabus,
 *    pricing and 2027 pricing pages; "About us" (global headquarters in Lake
 *    Mary, Florida; nearly 150 chapters in North America).
 *  - pearsonvue.com/iia (IIA exams at Pearson VUE test centres).
 *  - NYSE Listed Company Manual Section 303A.07(c) (every listed company must
 *    have an internal audit function; Cleary Gottlieb and Davis Polk on
 *    SR-NYSE-2026-37, a pending proposal to lengthen the transition period for
 *    new listings, which does not change the requirement itself).
 *  - Federal Reserve SR 13-1 / CA 13-1, Supplemental Policy Statement on the
 *    Internal Audit Function and Its Outsourcing (institutions with USD 10bn+
 *    in assets; revised 1 Oct 2025).
 *  - GAO, Government Auditing Standards 2024 revision (Yellow Book; effective
 *    for periods and performance audits beginning on or after 15 Dec 2025).
 *  - SOX 404 (management's annual assessment of internal control over
 *    financial reporting).
 *  - BLS Occupational Outlook Handbook, May 2025 median pay: accountants and
 *    auditors USD 83,680; compliance officers USD 80,730; financial examiners
 *    USD 94,160. O*NET national wages (BLS 2025 data): financial managers
 *    USD 166,570.
 * GPC claims (IIA India Authorized Learning Partner, Gleim, mentor, 1,500+
 * learners, weekend live classes with LMS recordings, learners in Abu Dhabi,
 * Bahrain and Kuwait) come from content already published on this site. No
 * GPC office in the USA is claimed, and no US learner is named.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const BLS_OOH = 'https://www.bls.gov/ooh';

const ciaUsa: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-usa',
    course: 'cia',
    country: 'USA',
    countryCode: 'us',

    seo: {
        title: 'CIA Course in USA | CIA Training, Fees & Exam Prep | GPC',
        description: 'CIA course in USA for working auditors: live online CIA training, Gleim 2025 syllabus content, IIA fees in USD, eligibility, salaries and exam centre guidance.',
        keywords: [
            'CIA course in USA',
            'CIA training in USA',
            'CIA certification course USA',
            'CIA exam preparation USA',
            'CIA training institute in USA',
            'CIA certification fees in USA',
            'Best CIA training provider in USA',
            'CIA course fees in USA',
            'CIA online training in USA',
            'CIA certification cost in USA',
            'Online CIA course USA',
        ],
    },

    hero: {
        h1: '*CIA Course in USA* Built Around a Busy Audit Calendar',
        intro: 'Quarter-end closes, SOX 404 testing and audit committee deadlines leave US auditors little time to study. Our CIA course in USA gives you live online classes on weekends, Gleim study material on the 2025 syllabus and a mentor who tracks your progress part by part, so you can walk into a Pearson VUE test centre in your state ready for all three exams.',
        cta: 'Talk to a CIA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CIA Certification*?',
        paragraph: "The Certified Internal Auditor (CIA) is The IIA's designation for internal auditors, earned by passing three exams covering standards, engagement work and audit leadership.",
    },

    fit: {
        heading: 'Is the *CIA* Really Right for You in the USA?',
        intro: 'Before you invest in CIA training in USA, check whether your situation matches one of these. The CIA tends to pay off fastest when:',
        bullets: [
            'You are an external auditor at a Big 4 or mid-tier firm in New York, Chicago or Dallas and want to move in-house without restarting as a junior.',
            "You work at a bank or holding company with USD 10 billion or more in assets, where the Federal Reserve's supplemental policy statement on internal audit (SR 13-1) sets expectations for an independent, board-overseen function.",
            "You support a federal, state or local government audit office that follows GAO's Government Auditing Standards (the Yellow Book), whose 2024 revision now applies to audits of periods beginning on or after 15 December 2025.",
            'You handle finance, tax or compliance at a public company and keep getting pulled into SOX 404 control testing, or at an NYSE-listed company, which must maintain an internal audit function.',
            'You already hold a CPA, CA or ACCA and want a credential that says internal audit, not just accounting.',
            'You are aiming for audit manager, director or Chief Audit Executive roles, where the CIA is the credential most directly tied to the job.',
            'It is probably not your first step if you are a recent graduate with no audit experience. The IAP is the better starting point, and it waives CIA Part 1 later.',
        ],
        cta: 'Check If the CIA Fits Me',
    },

    eligibility: {
        heading: '*CIA Eligibility* Requirements in the USA',
        intro: 'The IIA sets one global standard, so US candidates qualify through the same mix of education, experience and professional credentials.',
        table: {
            columns: ['Candidate profile', 'Requirement', 'Route to the CIA'],
            rows: [
                ["Master's degree holder", '1 year of internal audit or related experience', 'Standard route: Parts 1, 2 and 3'],
                ["Bachelor's degree holder", '2 years of internal audit or related experience', 'Standard route: Parts 1, 2 and 3'],
                ['Active IAP holder', 'Experience based on your education level', 'Part 1 waived: sit Parts 2 and 3 only'],
                ['Student or no degree', 'Pass the IAP exam within 2 years', 'Complete the IAP first, then apply for the CIA'],
                ['ACCA member', 'Education and experience waived', 'Standard route: Parts 1, 2 and 3'],
                ['Active US CPA', 'Education waived; experience still required', 'Standard route: Parts 1, 2 and 3'],
                ['Qualified CA/CPA or active CISA holder', 'Meet the Challenge Exam criteria', 'One CIA Challenge Exam covering all three parts'],
            ],
        },
        note: 'Related experience includes quality assurance, risk management, compliance, external audit and internal control. Every applicant also needs proof of education and a valid government-issued photo ID.',
    },

    whyNotGeneric: {
        heading: 'Why the *CIA* and Not a Generic Audit Course?',
        paragraphs: [
            "US rules spell out what internal audit must cover. The NYSE requires every listed company to have an internal audit function under Section 303A.07(c) of its Listed Company Manual, SOX 404 makes management assess internal control over financial reporting every year, and the Federal Reserve sets internal audit expectations for larger banks. Employers want proof you can work to that standard, and a certificate of attendance does not give it.",
            "The CIA is assessed against The IIA's Global Internal Audit Standards, the same standards a quality assessment review measures an audit function against. A short course shows you attended; three proctored exams show you can plan an engagement, evaluate evidence and report to an audit committee.",
            'It also travels with you. US careers often move between states, sectors and countries, and a CIA earned here is recognised wherever The IIA operates, so the effort is not tied to one employer or one market.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA* and Gleim',
        paragraph: 'Global Professional Certifications is an IIA India Authorized Learning Partner, and our CIA programme is built on Gleim CIA Review, updated for the 2025 syllabus. You learn from material written around the current exam blueprint, while your mentor adds examples from SOX testing, bank audits and public-company reviews that standard textbooks rarely cover.',
        whyItMatters: "Why it matters: an authorised partner has to keep its teaching aligned with what The IIA actually examines, and Gleim's question bank mirrors the format you will meet at the test centre. That alignment is the first thing to check in any CIA training institute in USA, because it decides whether your limited study hours go to tested content or to outdated notes.",
    },

    syllabus: {
        heading: 'The CIA *Syllabus*: What Each Part Covers',
        intro: 'Since 28 May 2025 the English-language exam follows the new syllabus aligned to the Global Internal Audit Standards, so any CIA certification course USA candidates choose should teach this version. Weightings show how much of each exam a domain carries:',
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
        cta: 'Enrol in the CIA Programme',
        sources: [{ label: 'The IIA, CIA exam syllabus (2025)', url: 'https://www.theiia.org/cia2025' }],
    },

    preparation: {
        heading: '*CIA Exam Preparation* USA: Six Habits That Survive Audit Season',
        intro: 'Good CIA exam preparation USA professionals can sustain depends less on raw study hours and more on a plan that survives quarter-end. Six things make the difference:',
        points: [
            { title: 'Book your exam window early', text: 'Each exam registration is valid for 180 days. Choose a Pearson VUE date first, then plan backwards so audit season does not swallow your preparation.' },
            { title: 'Start with the part closest to your job', text: 'Parts can be taken in any order. If you already plan and run engagements, Part 2 may feel closest to your day job and give you early momentum.' },
            { title: 'Plan around the time difference', text: 'Our online CIA course USA learners join runs as weekend live classes on an India-based schedule, with every session recorded. An advisor confirms how batch timing falls in your US time zone; keep weekday evenings for short MCQ sessions.' },
            { title: 'Practise in the real format', text: "Work through Gleim's question bank under timed conditions: 150 minutes for Part 1, 120 for Parts 2 and 3. Review every wrong answer until you can explain why the right option wins." },
            { title: 'Map standards to US situations', text: 'Link each topic to something you have seen: a SOX 404 control deficiency, a bank examination finding or a Yellow Book performance audit. Scenario questions become easier to reason through.' },
            { title: 'Decide on English or Spanish early', text: "The CIA is offered in Spanish as well as English. Translated exams move to the 2025 syllabus on their own schedule, so check The IIA's exam language page and make sure your material matches the version you will sit." },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'CIA *Salary* Potential in the USA by Job Role',
        intro: 'Pay depends on employer, state and seniority. These national medians from the US Bureau of Labor Statistics (May 2025) show where internal audit careers in the USA lead:',
        table: {
            columns: ['Role', 'BLS occupation group', 'Median pay (USD a year)'],
            rows: [
                ['Staff or Senior Internal Auditor', 'Accountants and auditors', '83,680'],
                ['Compliance Officer', 'Compliance officers', '80,730'],
                ['Bank or Insurance Examiner', 'Financial examiners', '94,160'],
                ['Audit Director, Controller or Finance Head', 'Financial managers', '166,570'],
            ],
        },
        note: 'Figures are national median annual wages for each BLS occupation group, half of workers earn more and half less, and they exclude overtime and most bonuses. BLS counts internal auditors within accountants and auditors and does not isolate a CIA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [
            { label: 'BLS, Occupational Outlook Handbook: Accountants and Auditors', url: `${BLS_OOH}/business-and-financial/accountants-and-auditors.htm` },
            { label: 'BLS, Occupational Outlook Handbook: Compliance Officers', url: `${BLS_OOH}/business-and-financial/compliance-officers.htm` },
            { label: 'BLS, Occupational Outlook Handbook: Financial Examiners', url: `${BLS_OOH}/business-and-financial/financial-examiners.htm` },
            { label: 'O*NET, national wages for Financial Managers (BLS 2025 data)', url: 'https://www.onetonline.org/link/localwages/11-3031.01' },
        ],
    },

    examStructure: {
        heading: 'CIA *Exam Structure*: Questions, Time and Passing Score',
        intro: 'All three parts are computer-based multiple-choice exams, and you can sit them in any order.',
        table: {
            columns: ['Part', 'Questions', 'Time', 'Passing score'],
            rows: [
                ['Part 1: Internal Audit Fundamentals', '125', '150 minutes', '600 on a 250–750 scale'],
                ['Part 2: Internal Audit Engagement', '100', '120 minutes', '600 on a 250–750 scale'],
                ['Part 3: Internal Audit Function', '100', '120 minutes', '600 on a 250–750 scale'],
            ],
        },
        notes: [
            'You have 3 years from acceptance into the programme to pass all parts, and each exam registration is valid for 180 days.',
            'If you do not pass a part, you can retake it after 30 days. Results arrive within 3 weeks.',
            'The IIA delivers the CIA at Pearson VUE test centres, not through online proctoring. Pearson VUE has test centres across the US; check its locator for current IIA availability near you before booking.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*CIA Certification Cost* in USA',
        intro: 'The IIA sets its prices in US dollars, so there is no conversion to worry about. These are the CIA certification fees in USA for the exam route:',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member'],
            rows: [
                ['CIA application', 'USD 120', 'USD 240'],
                ['Part 1 exam', 'USD 310', 'USD 445'],
                ['Part 2 exam', 'USD 280', 'USD 415'],
                ['Part 3 exam', 'USD 280', 'USD 415'],
                ['Total exam route', 'USD 990', 'USD 1,515'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75', 'USD 75'],
                ['GPC CIA course fees in USA', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published higher 2027 prices (for example, Part 1 rises to USD 355 for members and USD 475 for non-members). Check theiia.org for the price that applies on your registration date.',
            'IIA membership, held through The IIA and its local chapters across the US, lowers exam fees and adds CPE events. Compare the membership cost with the savings before you register.',
            'Taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
        ],
    },

    comparison: {
        heading: 'CIA vs CISA vs IAP: Which Suits *US Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'IT audit, controls and information security', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control or security (some waivers)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'Auditors in banks, fintechs and technology-heavy entities', 'Graduates and career-changers starting out'],
                ['Fit in the USA', 'NYSE-listed companies, SOX programmes, bank and government audit functions', 'SOX IT general controls, bank IT examinations and cyber assurance', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If you want to lead an internal audit function, start with the CIA. If your audits are mostly about systems and cyber controls, look at the CISA, and some auditors eventually hold both. If you are new to audit, the IAP gets you started and counts toward the CIA later.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Gleim content on the 2025 syllabus', text: 'Gleim study material and practice questions aligned to the current exam are part of the programme.' },
            { title: 'Recorded for every time zone', text: 'Our CIA online training in USA runs as weekend live sessions, and LMS access lets you catch up when the live slot or audit season does not suit you.' },
            { title: 'Examples you will recognise', text: 'Your mentor connects the standards to regulator inspections, control testing and fraud cases from real audit work.' },
            { title: 'Clear guidance before you pay', text: 'We explain eligibility, IIA fees and exam booking up front, so there are no surprises after you enrol.' },
            { title: 'An international peer group', text: 'Professionals from India, Abu Dhabi, Bahrain and Kuwait have trained with us, so you study alongside auditors who work under different regulators.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CIA Course* in USA',
        paragraph: 'Tell us where you are in your career and we will share upcoming batch dates, the programme fee and a study plan for your CIA training in USA.',
    },

    testimonials: {
        heading: 'What Our *CIA Learners* Say',
        paragraph: 'Working auditors from India, the Gulf and beyond on how they prepared.',
    },

    finalCta: {
        heading: 'Start Your *CIA Journey* in the USA',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your US work schedule. One call with our advisors is enough to know if the CIA is right for you.',
        cta: 'Get My CIA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CIA certification cost in USA?',
            answer: "The IIA's exam route costs USD 1,515 for non-members and USD 990 for IIA members, covering the application and all three parts. Training is separate, so add the programme fee of whichever provider you choose to get your full CIA certification cost in USA.",
        },
        {
            question: 'What are the CIA certification fees in USA for IIA members?',
            answer: 'Members pay USD 120 to apply and USD 310, 280 and 280 for Parts 1, 2 and 3. The IIA has announced higher 2027 prices, so confirm the CIA certification fees in USA on theiia.org before you register.',
        },
        {
            question: 'What are the CIA course fees in USA at GPC?',
            answer: 'Our programme fee depends on the batch and the parts you need, so our advisors share the current CIA course fees in USA together with what is included: live classes, Gleim material and mentor support. Use the Get Started button on this page to request it.',
        },
        {
            question: 'Can I take the CIA exam online from the USA?',
            answer: 'No. The IIA delivers the CIA at Pearson VUE test centres, so you can prepare through CIA online training in USA but must sit each exam in person at a centre near you.',
        },
        {
            question: 'Is there an online CIA course USA professionals can follow on weekends?',
            answer: 'Yes. Our online CIA course USA learners join runs as live weekend classes with LMS recordings, so you can attend live where the timing suits your time zone and watch the rest later. Only the exams themselves must be taken at a test centre.',
        },
        {
            question: 'How long does it take to complete the CIA?',
            answer: 'You have 3 years from acceptance to pass all three parts. Among our learners, the fastest have cleared all three parts in 3 to 9 months. With steady CIA exam preparation USA professionals can plan one part at a time around their audit calendar.',
        },
        {
            question: 'Is the CIA exam available in Spanish?',
            answer: "Yes. The IIA offers the CIA in Spanish and several other languages as well as English. Translated exams move to the 2025 syllabus on their own schedule, so check The IIA's exam language page and make sure your study material matches the version on your exam date.",
        },
        {
            question: 'Do I need a degree to become a CIA?',
            answer: "Not to get started. Without a degree, The IIA's route is to pass the IAP within 2 years and then apply for the CIA. A good CIA certification course USA learners can rely on will check your eligibility before you enrol.",
        },
        {
            question: 'How do I choose the best CIA training provider in USA?',
            answer: "Whether you pick an online provider or a CIA training institute in USA with a classroom, check five things: IIA learning-partner status, material aligned to the 2025 syllabus, who teaches the live classes, support between sessions, and a clear split between IIA fees and the provider's own fee. That checklist tells you more than any 'best CIA training provider in USA' label.",
        },
        {
            question: 'Is the CIA worth it in the USA?',
            answer: 'For an internal audit career, usually yes. NYSE rules require every listed company to keep an internal audit function, and BLS data for May 2025 puts the median pay of financial managers, the senior roles audit careers often lead to, at USD 166,570 a year. The CIA course in USA is the most direct preparation for that path.',
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: "CIA course in USA from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in the USA",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for USA",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                // No timezone: classes follow an India-based schedule and the country spans
                // several time zones (advisors confirm local timing), so none is stated.
            },
        ],
    },
};

export default ciaUsa;
