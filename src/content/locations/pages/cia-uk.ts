import type { LocationPageContent } from '../types';

/*
 * CIA course in the UK.
 *
 * Built from cia-uae.ts (same sections and wording); UAE-only facts swapped
 * for UK equivalents.
 *
 * Facts checked 2026-12-14 against:
 *  - theiia.org: CIA page, cia2025 syllabus, pricing and 2027 pricing pages,
 *    pearsonvue.com/iia (as for cia-uae.ts, checked 2026-12-02).
 *  - charterediia.org: CIA learning page (membership £254 a year, £148 one-off
 *    application fee, VAT exempt; CIA fees paid in USD to IIA Global; members
 *    of the Chartered IIA needed for the CIA Challenge Exam in the UK and
 *    Ireland; its own dollar figures differ from IIA Global's price list);
 *    Chartered Internal Auditor page (an active CIA is one entry route to the
 *    Chartered by Learning programme for CMIIA status); membership page
 *    (affiliate of The IIA). Internal Audit Code of Practice (2024, financial
 *    services, private and third sectors, effective January 2025).
 *  - FRC, UK Corporate Governance Code 2024: Provision 29 declaration on
 *    material controls for financial years beginning on or after 1 Jan 2026;
 *    ICAEW, "2026: get ready for Provision 29".
 *  - FCA Handbook SYSC 6.2 (internal audit function where appropriate and
 *    proportionate) and SMF5 (head of internal audit) for PRA-authorised and
 *    enhanced-scope SMCR firms.
 *  - GOV.UK: DAO letter, Global Internal Audit Standards in the UK Public
 *    Sector from 1 April 2025; GovS 009.
 *  - GOV.UK: failure to prevent fraud offence (ECCTA 2023), in force
 *    1 September 2025.
 *  - Hays UK Salary & Recruiting Trends 2026, Accountancy & Finance,
 *    "Internal audit" regional table (p. 19).
 *  - GBP/USD around 1.30 in early December 2026 (Pound Sterling Live), so
 *    GBP figures use £0.77 per US dollar.
 * GPC claims (IIA India Authorized Learning Partner, Gleim, weekend live
 * classes, mentor, 1,500+ learners, Gulf learners) come from content already
 * published on this site. No UK office and no UK learner is claimed.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const HAYS_UK_AF_2026 = 'https://www.hays.co.uk/documents/d/global/hays-pdf-af-uksg26';

const ciaUk: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-uk',
    course: 'cia',
    country: 'UK',
    countryCode: 'gb',

    seo: {
        title: 'CIA Course in UK | CIA Training, Fees & Exam Prep | GPC',
        description: 'CIA course in UK for working auditors: live online CIA training, Gleim 2025 syllabus content, IIA fees in GBP, eligibility, salaries and exam centre guidance.',
        keywords: [
            'CIA course in UK',
            'CIA training in UK',
            'CIA certification course UK',
            'CIA exam preparation UK',
            'CIA training institute in UK',
            'CIA certification fees in UK',
            'Best CIA training provider in UK',
            'CIA course fees in UK',
            'CIA online training in UK',
            'CIA certification cost in UK',
            'Online CIA course UK',
        ],
    },

    hero: {
        h1: '*CIA Course in UK* Built Around a Busy Audit Calendar',
        intro: 'Year-end closes, FCA reviews and new Provision 29 control declarations leave UK auditors little time to study. Our CIA course in UK gives you live online classes on weekends, Gleim study material on the 2025 syllabus and a mentor who tracks your progress part by part, so you can walk into a Pearson VUE test centre in the UK ready for all three exams.',
        cta: 'Talk to a CIA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CIA Certification*?',
        paragraph: "The Certified Internal Auditor (CIA) is The IIA's designation for internal auditors, earned by passing three exams covering standards, engagement work and audit leadership.",
    },

    fit: {
        heading: 'Is the *CIA* Really Right for You in the UK?',
        intro: 'Before you invest in CIA training in UK, check whether your situation matches one of these. The CIA tends to pay off fastest when:',
        bullets: [
            'You are an external auditor at a Big 4 or mid-tier firm in London, Manchester or Edinburgh and want to move in-house without restarting as a junior.',
            'You work in a bank, insurer or investment firm regulated by the FCA, where rules expect an independent internal audit function and the head of internal audit is a senior manager function at larger firms.',
            'You support a government department, council or NHS body whose internal audit service has followed the Global Internal Audit Standards in the UK Public Sector since 1 April 2025.',
            'You handle finance, tax or compliance at a listed company and keep getting pulled into control reviews as boards prepare their Provision 29 declaration on material controls.',
            'You already hold an ACCA, ACA, CIMA or CPA and want a credential that says internal audit, not just accounting.',
            'You are aiming for audit manager, director or Chief Internal Auditor roles, where the CIA is the credential most directly tied to the job.',
            'It is probably not your first step if you are a recent graduate with no audit experience. The IAP is the better starting point, and it waives CIA Part 1 later.',
        ],
        cta: 'Check If the CIA Fits Me',
    },

    eligibility: {
        heading: '*CIA Eligibility* Requirements in the UK',
        intro: 'The IIA sets one global standard, so UK candidates qualify through the same mix of education, experience and professional credentials.',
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
        note: 'Related experience includes quality assurance, risk management, compliance, external audit and internal control. Every applicant also needs proof of education and a valid government-issued photo ID. The Chartered IIA says UK candidates must be its members to sit the CIA Challenge Exam.',
    },

    whyNotGeneric: {
        heading: 'Why the *CIA* and Not a Generic Audit Course?',
        paragraphs: [
            "UK rules spell out what an internal audit function must look like. FCA rules expect many regulated firms to run an independent internal audit function, the Chartered IIA's Internal Audit Code of Practice sets the bar for financial services, private and third-sector functions, and boards applying the 2024 UK Corporate Governance Code must now declare whether their material controls are effective. Employers want proof you can work to that standard, and a certificate of attendance does not give it.",
            "The CIA is assessed against The IIA's Global Internal Audit Standards, the same standards a quality assessment review measures an audit function against. A short course shows you attended; three proctored exams show you can plan an engagement, evaluate evidence and report to an audit committee.",
            'It also travels with you. UK careers often move between London, Europe, the Gulf and Asia, and a CIA earned here is recognised wherever The IIA operates, so the effort is not tied to one employer or one country.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA* and Gleim',
        paragraph: 'Global Professional Certifications is an IIA India Authorized Learning Partner, and our CIA programme is built on Gleim CIA Review, updated for the 2025 syllabus. You learn from material written around the current exam blueprint, while your mentor adds UK examples from banking, public sector and listed-company audits that standard textbooks rarely cover.',
        whyItMatters: "Why it matters: an authorised partner has to keep its teaching aligned with what The IIA actually examines, and Gleim's question bank mirrors the format you will meet at the test centre. That alignment is the first thing to check in any CIA training institute in UK, because it decides whether your limited study hours go to tested content or to outdated notes.",
    },

    syllabus: {
        heading: 'The CIA *Syllabus*: What Each Part Covers',
        intro: 'Since 28 May 2025 the English-language exam follows the new syllabus aligned to the Global Internal Audit Standards, so any CIA certification course UK candidates choose should teach this version. Weightings show how much of each exam a domain carries:',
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
        heading: '*CIA Exam Preparation* UK: Six Habits That Survive Audit Season',
        intro: 'Good CIA exam preparation UK professionals can sustain depends less on raw study hours and more on a plan that survives quarter-end. Six things make the difference:',
        points: [
            { title: 'Book your exam window early', text: 'Each exam registration is valid for 180 days. Choose a Pearson VUE date first, then plan backwards so audit season does not swallow your preparation.' },
            { title: 'Start with the part closest to your job', text: 'Parts can be taken in any order. If you already plan and run engagements, Part 2 may feel closest to your day job and give you early momentum.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'Our online CIA course UK learners join runs as weekend live classes with every session recorded. An advisor will confirm how the batch timing falls in UK time, and weekday evenings suit short MCQ sessions.' },
            { title: 'Practise in the real format', text: "Work through Gleim's question bank under timed conditions: 150 minutes for Part 1, 120 for Parts 2 and 3. Review every wrong answer until you can explain why the right option wins." },
            { title: 'Map standards to UK situations', text: 'Link each topic to something you have seen: an FCA skilled person review, a Provision 29 material controls test or a failure to prevent fraud risk assessment. Scenario questions become easier to reason through.' },
            { title: 'Think about chartered status early', text: "An active CIA is one of the entry routes to the Chartered IIA's Chartered by Learning programme for CMIIA status, so if you aim to lead a UK function, treat the CIA as the first step." },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'CIA *Salary* Potential in the UK by Job Role',
        intro: 'Pay depends on region, employer size and sector. These annual ranges from the Hays UK Salary & Recruiting Trends 2026 guide show where internal audit careers in the UK lead:',
        table: {
            columns: ['Role', 'London (£ a year)', 'North West England (£ a year)', 'Scotland (£ a year)'],
            rows: [
                ['Junior Auditor', '45,000 – 60,000', '35,000 – 47,000', '33,000 – 43,000'],
                ['Senior Auditor', '65,000 – 80,000', '47,000 – 63,000', '45,000 – 60,000'],
                ['Audit Manager', '75,000 – 100,000', '65,000 – 85,000', '55,000 – 75,000'],
                ['Senior Audit Manager', '95,000 – 130,000', '70,000 – 100,000', '70,000 – 95,000'],
                ['Head of / Director of Internal Audit', '140,000 – 250,000', '85,000 – 130,000', '90,000 – 160,000'],
            ],
        },
        note: 'Figures are annual salary ranges from the guide\'s internal audit table and exclude bonuses and benefits. The guide does not isolate a CIA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [{ label: 'Hays, UK Salary & Recruiting Trends 2026: Accountancy & Finance', url: HAYS_UK_AF_2026 }],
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
            'The IIA delivers the CIA at Pearson VUE test centres, not through online proctoring. Use the Pearson VUE locator to find a UK centre that currently offers IIA exams before booking.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*CIA Certification Cost* in UK',
        intro: 'The IIA bills UK candidates in US dollars. These are the CIA certification fees in UK for the exam route, with approximate GBP at about £0.77 per US dollar (December 2026):',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member'],
            rows: [
                ['CIA application', 'USD 120 (≈ £92)', 'USD 240 (≈ £185)'],
                ['Part 1 exam', 'USD 310 (≈ £239)', 'USD 445 (≈ £343)'],
                ['Part 2 exam', 'USD 280 (≈ £216)', 'USD 415 (≈ £320)'],
                ['Part 3 exam', 'USD 280 (≈ £216)', 'USD 415 (≈ £320)'],
                ['Total exam route', 'USD 990 (≈ £762)', 'USD 1,515 (≈ £1,167)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75', 'USD 75'],
                ['GPC CIA course fees in UK', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published higher 2027 prices (for example, Part 1 rises to USD 355 for members and USD 475 for non-members). Check theiia.org for the price that applies on your registration date.',
            "In the UK, IIA membership comes through the Chartered IIA, The IIA's UK and Ireland affiliate, at £254 a year plus a one-off £148 application fee (VAT exempt). Its pages quote slightly different dollar fees; the IIA price on the day you register is the one that applies.",
            'Taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'Chartered IIA, Certified Internal Auditor', url: 'https://charterediia.org/learning/certified-internal-auditor/' },
        ],
    },

    comparison: {
        heading: 'CIA vs CISA vs IAP: Which Suits *UK Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'IT audit, controls and information security', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control or security (some waivers)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'Auditors in banks, fintechs and technology-heavy entities', 'Graduates and career-changers starting out'],
                ['Fit in the UK', 'FCA-regulated firms, listed companies and public sector internal audit', 'Operational resilience, cyber and third-party technology reviews', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If you want to lead an internal audit function, start with the CIA. If your audits are mostly about systems and cyber controls, look at the CISA, and some auditors eventually hold both. If you are new to audit, the IAP gets you started and counts toward the CIA later.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Gleim content on the 2025 syllabus', text: 'Gleim study material and practice questions aligned to the current exam are part of the programme.' },
            { title: 'Live online, with recordings', text: 'Our CIA online training in UK runs as weekend live sessions, and LMS access lets you catch up when audit season runs late.' },
            { title: 'Examples you will recognise', text: 'Your mentor connects the standards to regulator reviews, control declarations and fraud cases from real audit work.' },
            { title: 'Clear guidance before you pay', text: 'We explain eligibility, IIA fees and exam booking up front, so there are no surprises after you enrol.' },
            { title: 'Learners from India, the Gulf and beyond', text: 'Professionals from India, Abu Dhabi, Bahrain and Kuwait have trained with us, so you study alongside peers working to the same IIA standards.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CIA Course* in UK',
        paragraph: 'Tell us where you are in your career and we will share upcoming batch dates, the programme fee and a study plan for your CIA training in UK.',
    },

    testimonials: {
        heading: 'What Our *CIA Learners* Say',
        paragraph: 'Working auditors from India, the Gulf and beyond on how they prepared.',
    },

    finalCta: {
        heading: 'Start Your *CIA Journey* in the UK',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your UK work schedule. One call with our advisors is enough to know if the CIA is right for you.',
        cta: 'Get My CIA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CIA certification cost in UK?',
            answer: "The IIA's exam route costs about USD 1,515 (≈ £1,167) for non-members and USD 990 (≈ £762) for IIA members, covering the application and all three parts. Training is separate, so add the programme fee of whichever provider you choose to get your full CIA certification cost in UK.",
        },
        {
            question: 'What are the CIA certification fees in UK for IIA members?',
            answer: 'Members pay USD 120 to apply and USD 310, 280 and 280 for Parts 1, 2 and 3. The IIA has announced higher 2027 prices, so confirm the CIA certification fees in UK on theiia.org before you register.',
        },
        {
            question: 'What are the CIA course fees in UK at GPC?',
            answer: 'Our programme fee depends on the batch and the parts you need, so our advisors share the current CIA course fees in UK together with what is included: live classes, Gleim material and mentor support. Use the Get Started button on this page to request it.',
        },
        {
            question: 'Can I take the CIA exam online from the UK?',
            answer: 'No. The IIA delivers the CIA at Pearson VUE test centres, so you can prepare through CIA online training in UK but must sit each exam in person at a Pearson VUE centre near you.',
        },
        {
            question: 'Is there an online CIA course UK professionals can follow on weekends?',
            answer: 'Yes. Our online CIA course UK learners join runs as live weekend classes with LMS access and recordings, so a session that falls at an awkward UK time can be watched later. Only the exams themselves must be taken at a test centre.',
        },
        {
            question: 'How long does it take to complete the CIA?',
            answer: 'You have 3 years from acceptance to pass all three parts. Among our learners, the fastest have cleared all three parts in 3 to 9 months. With steady CIA exam preparation UK professionals can plan one part at a time around their audit calendar.',
        },
        {
            question: "Is the CIA the same as the Chartered IIA's chartered status?",
            answer: "No. The CIA is The IIA's global certification. The Chartered IIA, The IIA's UK and Ireland affiliate, separately awards Chartered Internal Auditor (CMIIA) status, and an active CIA is one of the entry routes to its Chartered by Learning programme.",
        },
        {
            question: 'Do I need a degree to become a CIA?',
            answer: "Not to get started. Without a degree, The IIA's route is to pass the IAP within 2 years and then apply for the CIA. A good CIA certification course UK learners can rely on will check your eligibility before you enrol.",
        },
        {
            question: 'How do I choose the best CIA training provider in UK?',
            answer: "Whether you pick an online provider or a CIA training institute in UK with a classroom, check five things: IIA learning-partner status, material aligned to the 2025 syllabus, who teaches the live classes, support between sessions, and a clear split between IIA fees and the provider's own fee. That checklist tells you more than any 'best CIA training provider in UK' label.",
        },
        {
            question: 'Is the CIA worth it in the UK?',
            answer: "For an internal audit career, usually yes. FCA rules, the UK Corporate Governance Code and public sector standards all depend on effective internal audit, and the Hays UK 2026 guide puts heads of internal audit in London at £140,000–250,000 a year. The CIA course in UK is the most direct preparation for that path.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: "CIA course in UK from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in the UK",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for UK",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Europe/London',
            },
        ],
    },
};

export default ciaUk;
