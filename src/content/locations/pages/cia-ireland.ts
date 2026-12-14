import type { LocationPageContent } from '../types';

/*
 * CIA course in Ireland. Same structure and copy as cia-uae.ts, with the
 * country-specific facts replaced by Irish ones.
 *
 * Facts checked 2026-12-14 against:
 *  - theiia.org: CIA page (eligibility, exam structure, 2025 syllabus,
 *    languages incl. French, German, Polish, Portuguese, Spanish), pricing and
 *    2027 pricing pages, Pearson VUE delivery (pearsonvue.com/iia).
 *  - charterediia.org / iia.org.uk: the Chartered IIA is The IIA's institute
 *    for the UK and Ireland (formerly IIA UK and Ireland).
 *  - centralbank.ie: Corporate Governance Requirements for Credit
 *    Institutions 2015 and Insurance Undertakings 2015 (internal audit
 *    defined as a control function); Credit Union Handbook, internal audit
 *    (board must appoint an internal audit function); DORA pages (applies
 *    in full from January 2025). DORA Article 6(6): the ICT risk management
 *    framework is audited on a regular basis under the audit plan.
 *  - gov.ie / audit.gov.ie: Code of Practice for the Governance of State
 *    Bodies (2016), section 7 on internal audit and audit and risk
 *    committees; C&AG guidance that the Code made audit committees mandatory.
 *  - CFA Institute Ireland community page: Pearson VUE centres in Dublin and
 *    Cork (availability for IIA exams to be checked on the locator).
 *  - EUR/USD about 1.085 in mid-December 2026 (Pound Sterling Live, ECB-based
 *    data), so USD 1 ≈ EUR 0.92.
 *  - Morgan McKinley Ireland Salary Guide 2026 (public salary-calculator
 *    pages, Dublin and Cork).
 * GPC claims (IIA India Authorized Learning Partner, Gleim, weekend live
 * classes with recordings, Arpit Garg CA CIA CISA, 1,500+ professionals,
 * 6+ years, learners from India, the Gulf and beyond) come from content
 * already published on this site. No GPC office in Ireland is claimed, and no
 * Irish learner is named.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const MM_IE = 'https://www.morganmckinley.com/ie/salary-guide/accounting-finance/permanent-salaries';

const ciaIreland: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-ireland',
    course: 'cia',
    country: 'Ireland',
    countryCode: 'ie',

    seo: {
        title: 'CIA Course in Ireland | CIA Training, Fees & Exam Prep | GPC',
        description: 'CIA course in Ireland for working auditors: live online CIA training, Gleim 2025 syllabus content, IIA fees in EUR, eligibility, salaries and exam centre guidance.',
        keywords: [
            'CIA course in Ireland',
            'CIA training in Ireland',
            'CIA certification course Ireland',
            'CIA exam preparation Ireland',
            'CIA training institute in Ireland',
            'CIA certification fees in Ireland',
            'Best CIA training provider in Ireland',
            'CIA course fees in Ireland',
            'CIA online training in Ireland',
            'CIA certification cost in Ireland',
            'Online CIA course Ireland',
        ],
    },

    hero: {
        h1: '*CIA Course in Ireland* Built Around a Busy Audit Calendar',
        intro: 'Year-end closes, Central Bank reviews and new DORA controls leave Irish auditors little time to study. Our CIA course in Ireland gives you live online classes on weekends, Gleim study material on the 2025 syllabus and a mentor who tracks your progress part by part, so you can walk into a Pearson VUE centre in Dublin or Cork ready for all three exams.',
        cta: 'Talk to a CIA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CIA Certification*?',
        paragraph: "The Certified Internal Auditor (CIA) is The IIA's designation for internal auditors, earned by passing three exams covering standards, engagement work and audit leadership.",
    },

    fit: {
        heading: 'Is the *CIA* Really Right for You in Ireland?',
        intro: 'Before you invest in CIA training in Ireland, check whether your situation matches one of these. The CIA tends to pay off fastest when:',
        bullets: [
            'You are an external auditor at a Big 4 or mid-tier firm in Dublin or Cork and want to move in-house without restarting as a junior.',
            "You work in a bank or insurer supervised by the Central Bank of Ireland, whose Corporate Governance Requirements treat internal audit as a control function, or in a credit union, where the board must appoint an internal audit function.",
            'You support a State body that follows the Code of Practice for the Governance of State Bodies, which sets out how internal audit and the audit and risk committee should work.',
            'You handle finance, risk or compliance at a regulated firm and keep getting pulled into control reviews since DORA began applying in January 2025.',
            'You already hold an ACCA, Chartered Accountants Ireland or CPA qualification and want a credential that says internal audit, not just accounting.',
            'You are aiming for audit manager, director or Chief Internal Auditor roles, where the CIA is the credential most directly tied to the job.',
            'It is probably not your first step if you are a recent graduate with no audit experience. The IAP is the better starting point, and it waives CIA Part 1 later.',
        ],
        cta: 'Check If the CIA Fits Me',
    },

    eligibility: {
        heading: '*CIA Eligibility* Requirements in Ireland',
        intro: 'The IIA sets one global standard, so Irish candidates qualify through the same mix of education, experience and professional credentials.',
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
            "Irish regulators spell out what an internal audit function must do. The Central Bank's Corporate Governance Requirements treat internal audit as a control function in banks and insurers, DORA requires firms to audit their ICT risk management framework regularly, and State bodies follow a Code of Practice covering internal audit and audit and risk committees. Employers want proof you can work to that standard, and a certificate of attendance does not give it.",
            "The CIA is assessed against The IIA's Global Internal Audit Standards, the same standards a quality assessment review measures an audit function against. A short course shows you attended; three proctored exams show you can plan an engagement, evaluate evidence and report to an audit committee.",
            'It also travels with you. Irish careers often move between Dublin, London, continental Europe and beyond, and a CIA earned here is recognised wherever The IIA operates, so the effort is not tied to one employer or one country.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA* and Gleim',
        paragraph: 'Global Professional Certifications is an IIA India Authorized Learning Partner, and our CIA programme is built on Gleim CIA Review, updated for the 2025 syllabus. You learn from material written around the current exam blueprint, while your mentor adds examples from banking, public-sector and listed-company audits that standard textbooks rarely cover.',
        whyItMatters: "Why it matters: an authorised partner has to keep its teaching aligned with what The IIA actually examines, and Gleim's question bank mirrors the format you will meet at the test centre. That alignment is the first thing to check in any CIA training institute in Ireland, because it decides whether your limited study hours go to tested content or to outdated notes.",
    },

    syllabus: {
        heading: 'The CIA *Syllabus*: What Each Part Covers',
        intro: 'Since 28 May 2025 the English-language exam follows the new syllabus aligned to the Global Internal Audit Standards, so any CIA certification course Ireland candidates choose should teach this version. Weightings show how much of each exam a domain carries:',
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
        heading: '*CIA Exam Preparation* Ireland: Six Habits That Survive Audit Season',
        intro: 'Good CIA exam preparation Ireland professionals can sustain depends less on raw study hours and more on a plan that survives quarter-end. Six things make the difference:',
        points: [
            { title: 'Book your exam window early', text: 'Each exam registration is valid for 180 days. Choose a Pearson VUE date first, then plan backwards so audit season does not swallow your preparation.' },
            { title: 'Start with the part closest to your job', text: 'Parts can be taken in any order. If you already plan and run engagements, Part 2 may feel closest to your day job and give you early momentum.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'Our online CIA course Ireland learners join runs as weekend live classes, with every session recorded. An advisor confirms how the batch timing falls in Irish time, and weekday evenings suit short, focused MCQ sessions.' },
            { title: 'Practise in the real format', text: "Work through Gleim's question bank under timed conditions: 150 minutes for Part 1, 120 for Parts 2 and 3. Review every wrong answer until you can explain why the right option wins." },
            { title: 'Map standards to Irish situations', text: 'Link each topic to something you have seen: a Central Bank inspection finding, a DORA ICT risk review or a State body audit and risk committee report. Scenario questions become easier to reason through.' },
            { title: 'Decide on your exam language early', text: 'Most Irish candidates sit in English, but the CIA is also offered in languages such as French, German, Polish, Portuguese and Spanish. Pick one before you buy material, so it matches the exam you will sit.' },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'CIA *Salary* Potential in Ireland by Job Role',
        intro: 'Pay depends on employer size, sector and city. These annual ranges from the Morgan McKinley Ireland Salary Guide 2026 show where internal audit careers in Ireland lead:',
        table: {
            columns: ['Role', 'Location', 'Annual salary (EUR)'],
            rows: [
                ['Internal Auditor', 'Dublin', '65,000 – 80,000'],
                ['Internal Audit Manager', 'Cork', '75,000 – 90,000'],
                ['Internal Audit Manager', 'Dublin', '75,000 – 100,000'],
                ['Group Internal Auditor', 'Dublin', '100,000 – 120,000'],
                ['Director of Internal Audit', 'Dublin', '90,000 – 125,000'],
                ['Chief Internal Auditor', 'Ireland', '150,000 – 300,000'],
                ['Risk Manager', 'Dublin', '85,000 – 95,000'],
                ['Compliance Manager', 'Dublin', '75,000 – 95,000'],
            ],
        },
        note: "Figures are Morgan McKinley's 2026 estimates of average annual salary, drawn from its placement data; ranges vary by industry and experience. The guide does not isolate a CIA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.",
        sources: [{ label: 'Morgan McKinley, Ireland Salary Guide 2026', url: MM_IE }],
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
            'The IIA delivers the CIA at Pearson VUE test centres, not through online proctoring. Pearson VUE has centres in Dublin and Cork; check the Pearson VUE locator for current IIA availability before booking.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*CIA Certification Cost* in Ireland',
        intro: 'The IIA charges Irish candidates its standard USD prices, with no separate local price list. These are the CIA certification fees in Ireland for the exam route, with approximate EUR at about 0.92 per dollar (mid-December 2026):',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member'],
            rows: [
                ['CIA application', 'USD 120 (≈ EUR 110)', 'USD 240 (≈ EUR 221)'],
                ['Part 1 exam', 'USD 310 (≈ EUR 285)', 'USD 445 (≈ EUR 409)'],
                ['Part 2 exam', 'USD 280 (≈ EUR 258)', 'USD 415 (≈ EUR 382)'],
                ['Part 3 exam', 'USD 280 (≈ EUR 258)', 'USD 415 (≈ EUR 382)'],
                ['Total exam route', 'USD 990 (≈ EUR 911)', 'USD 1,515 (≈ EUR 1,394)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75', 'USD 75'],
                ['GPC CIA course fees in Ireland', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published higher 2027 prices (for example, Part 1 rises to USD 355 for members and USD 475 for non-members). Check theiia.org for the price that applies on your registration date.',
            'IIA membership in Ireland is through the Chartered IIA, which covers the UK and Ireland. It lowers exam fees and adds CPE events, so compare the membership cost with the savings before you register.',
            'The euro amounts move with the exchange rate, and taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'Chartered IIA, membership', url: 'https://charterediia.org/membership/' },
        ],
    },

    comparison: {
        heading: 'CIA vs CISA vs IAP: Which Suits *Irish Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'IT audit, controls and information security', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control or security (some waivers)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'Auditors in banks, fintechs and technology-heavy entities', 'Graduates and career-changers starting out'],
                ['Fit in Ireland', 'Central Bank-regulated firms, credit unions and State body internal audit', 'DORA ICT risk reviews and technology firms with EU headquarters in Dublin', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If you want to lead an internal audit function, start with the CIA. If your audits are mostly about systems and cyber controls, look at the CISA, and some auditors eventually hold both. If you are new to audit, the IAP gets you started and counts toward the CIA later.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Gleim content on the 2025 syllabus', text: 'Gleim study material and practice questions aligned to the current exam are part of the programme.' },
            { title: 'Built for working schedules', text: 'Our CIA online training in Ireland runs as weekend live sessions, and LMS access lets you catch up when audit season runs late.' },
            { title: 'Examples you will recognise', text: 'Your mentor connects the standards to regulator inspections, control failures and fraud cases from real audit work.' },
            { title: 'Clear guidance before you pay', text: 'We explain eligibility, IIA fees and exam booking up front, so there are no surprises after you enrol.' },
            { title: 'Learners from many countries', text: 'Professionals from India, the Gulf and beyond have trained with us, so you study alongside peers from different audit environments.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CIA Course* in Ireland',
        paragraph: 'Tell us where you are in your career and we will share upcoming batch dates, the programme fee and a study plan for your CIA training in Ireland.',
    },

    testimonials: {
        heading: 'What Our *CIA Learners* Say',
        paragraph: 'Working auditors from India, the Gulf and beyond on how they prepared.',
    },

    finalCta: {
        heading: 'Start Your *CIA Journey* in Ireland',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your Irish work schedule. One call with our advisors is enough to know if the CIA is right for you.',
        cta: 'Get My CIA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CIA certification cost in Ireland?',
            answer: "The IIA's exam route costs about USD 1,515 (≈ EUR 1,394) for non-members and USD 990 (≈ EUR 911) for IIA members, covering the application and all three parts. Training is separate, so add the programme fee of whichever provider you choose to get your full CIA certification cost in Ireland.",
        },
        {
            question: 'What are the CIA certification fees in Ireland for IIA members?',
            answer: 'Members pay USD 120 to apply and USD 310, 280 and 280 for Parts 1, 2 and 3. The IIA has announced higher 2027 prices, so confirm the CIA certification fees in Ireland on theiia.org before you register.',
        },
        {
            question: 'What are the CIA course fees in Ireland at GPC?',
            answer: 'Our programme fee depends on the batch and the parts you need, so our advisors share the current CIA course fees in Ireland together with what is included: live classes, Gleim material and mentor support. Use the Get Started button on this page to request it.',
        },
        {
            question: 'Can I take the CIA exam online from Ireland?',
            answer: 'No. The IIA delivers the CIA at Pearson VUE test centres, so you can prepare through CIA online training in Ireland but must sit each exam in person, for example at a centre in Dublin or Cork.',
        },
        {
            question: 'Is there an online CIA course Ireland professionals can follow on weekends?',
            answer: 'Yes. Our online CIA course Ireland learners join runs as live weekend classes with every session recorded on the LMS, so you can catch up on anything that clashes with your week. Only the exams themselves must be taken at a test centre.',
        },
        {
            question: 'How long does it take to complete the CIA?',
            answer: 'You have 3 years from acceptance to pass all three parts. Among our learners, the fastest have cleared all three parts in 3 to 9 months. With steady CIA exam preparation Ireland professionals can plan one part at a time around their audit calendar.',
        },
        {
            question: 'Which languages can I take the CIA exam in?',
            answer: 'Most candidates in Ireland sit in English. The IIA also offers the CIA in languages including French, German, Polish, Portuguese and Spanish. Check the language list on theiia.org and make sure your study material matches the version on your exam date.',
        },
        {
            question: 'Do I need a degree to become a CIA?',
            answer: "Not to get started. Without a degree, The IIA's route is to pass the IAP within 2 years and then apply for the CIA. A good CIA certification course Ireland learners can rely on will check your eligibility before you enrol.",
        },
        {
            question: 'How do I choose the best CIA training provider in Ireland?',
            answer: "Whether you pick an online provider or a CIA training institute in Ireland with a classroom, check five things: IIA learning-partner status, material aligned to the 2025 syllabus, who teaches the live classes, support between sessions, and a clear split between IIA fees and the provider's own fee. That checklist tells you more than any 'best CIA training provider in Ireland' label.",
        },
        {
            question: 'Is the CIA worth it in Ireland?',
            answer: "For an internal audit career, usually yes. Central Bank governance rules, DORA and the State bodies Code all depend on strong internal audit, and Morgan McKinley's 2026 guide puts Dublin internal audit manager pay at EUR 75,000–100,000 a year. The CIA course in Ireland is the most direct preparation for that path.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: "CIA course in Ireland from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Ireland",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Ireland",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Europe/Dublin',
            },
        ],
    },
};

export default ciaIreland;
