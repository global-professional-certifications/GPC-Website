import type { LocationPageContent } from '../types';

/*
 * CIA course in UAE.
 *
 * Facts checked 2026-12-02 against: theiia.org (eligibility, exam structure,
 * syllabus PDFs V2.09.2024, pricing pages), pearsonvue.com/iia, uaeiaa.org,
 * CBUAE rulebook, SCA governance guide, UAE MoF (Corporate Tax), UAE
 * Accountability Authority / ADAA / Dubai FAA announcements, and the Cooper
 * Fitch UAE Salary Guide 2025. GPC claims (mentor, 1,500+ learners, Gulf
 * learners) come from content already published on this site.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';

const ciaUae: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-uae',
    course: 'cia',
    country: 'UAE',
    countryCode: 'ae',

    seo: {
        title: 'CIA Course in UAE | CIA Training, Fees & Exam Prep | GPC',
        description: 'CIA course in UAE for working auditors: live online CIA training, Gleim 2025 syllabus content, IIA fees in AED, eligibility, salaries and exam centre guidance.',
        keywords: [
            'CIA course in UAE',
            'CIA training in UAE',
            'CIA certification course UAE',
            'CIA exam preparation UAE',
            'CIA training institute in UAE',
            'CIA certification fees in UAE',
            'Best CIA training provider in UAE',
            'CIA course fees in UAE',
            'CIA online training in UAE',
            'CIA certification cost in UAE',
            'Online CIA course UAE',
        ],
    },

    hero: {
        h1: '*CIA Course in UAE* Built Around a Busy Audit Calendar',
        intro: 'Year-end closes, regulator reviews and new Corporate Tax controls leave UAE auditors little time to study. Our CIA course in UAE gives you live online classes on weekends, Gleim study material on the 2025 syllabus and a mentor who tracks your progress part by part, so you can walk into a Pearson VUE centre in Dubai or Abu Dhabi ready for all three exams.',
        cta: 'Talk to a CIA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CIA Certification*?',
        paragraph: "The Certified Internal Auditor (CIA) is The IIA's designation for internal auditors, earned by passing three exams covering standards, engagement work and audit leadership.",
    },

    fit: {
        heading: 'Is the *CIA* Really Right for You in the UAE?',
        intro: 'Before you invest in CIA training in UAE, check whether your situation matches one of these. The CIA tends to pay off fastest when:',
        bullets: [
            'You are an external auditor at a Big 4 or mid-tier firm in Dubai or Abu Dhabi and want to move in-house without restarting as a junior.',
            'You work in a bank or insurer supervised by the Central Bank of the UAE, where internal audit must be an independent function reporting to the board audit committee.',
            'You support a government entity that follows the internal audit rules of the UAE Accountability Authority, the Abu Dhabi Accountability Authority or the Dubai Financial Audit Authority.',
            'You handle finance, tax or compliance at a listed company or family group and keep getting pulled into control reviews since Corporate Tax arrived in 2023.',
            'You already hold an ACCA, CA or CPA and want a credential that says internal audit, not just accounting.',
            'You are aiming for audit manager, director or Chief Internal Auditor roles, where the CIA is the credential most directly tied to the job.',
            'It is probably not your first step if you are a recent graduate with no audit experience. The IAP is the better starting point, and it waives CIA Part 1 later.',
        ],
        cta: 'Check If the CIA Fits Me',
    },

    eligibility: {
        heading: '*CIA Eligibility* Requirements in the UAE',
        intro: 'The IIA sets one global standard, so UAE candidates qualify through the same mix of education, experience and professional credentials.',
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
            'UAE regulators spell out what an internal audit function must look like. The Central Bank expects banks and insurers to run an independent function reporting to the board audit committee, and listed companies must keep an internal audit department under SCA governance rules. Employers want proof you can work to that standard, and a certificate of attendance does not give it.',
            "The CIA is assessed against The IIA's Global Internal Audit Standards, the same standards a quality assessment review measures an audit function against. A short course shows you attended; three proctored exams show you can plan an engagement, evaluate evidence and report to an audit committee.",
            'It also travels with you. UAE careers often move between the Gulf, South Asia and Europe, and a CIA earned here is recognised wherever The IIA operates, so the effort is not tied to one employer or one visa.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA* and Gleim',
        paragraph: 'Global Professional Certifications is an IIA India Authorized Learning Partner, and our CIA programme is built on Gleim CIA Review, updated for the 2025 syllabus. You learn from material written around the current exam blueprint, while your mentor adds UAE examples from banking, government and listed-company audits that standard textbooks rarely cover.',
        whyItMatters: "Why it matters: an authorised partner has to keep its teaching aligned with what The IIA actually examines, and Gleim's question bank mirrors the format you will meet at the test centre. That alignment is the first thing to check in any CIA training institute in UAE, because it decides whether your limited study hours go to tested content or to outdated notes.",
    },

    syllabus: {
        heading: 'The CIA *Syllabus*: What Each Part Covers',
        intro: 'Since 28 May 2025 the English-language exam follows the new syllabus aligned to the Global Internal Audit Standards, so any CIA certification course UAE candidates choose should teach this version. Weightings show how much of each exam a domain carries:',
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
        heading: '*CIA Exam Preparation* UAE: Six Habits That Survive Audit Season',
        intro: 'Good CIA exam preparation UAE professionals can sustain depends less on raw study hours and more on a plan that survives quarter-end. Six things make the difference:',
        points: [
            { title: 'Book your exam window early', text: 'Each exam registration is valid for 180 days. Choose a Pearson VUE date first, then plan backwards so audit season does not swallow your preparation.' },
            { title: 'Start with the part closest to your job', text: 'Parts can be taken in any order. If you already plan and run engagements, Part 2 may feel closest to your day job and give you early momentum.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'The UAE weekend lines up with our online CIA course UAE schedule of weekend live classes, leaving weekday evenings for short, focused MCQ sessions.' },
            { title: 'Practise in the real format', text: "Work through Gleim's question bank under timed conditions: 150 minutes for Part 1, 120 for Parts 2 and 3. Review every wrong answer until you can explain why the right option wins." },
            { title: 'Map standards to UAE situations', text: 'Link each topic to something you have seen: a Central Bank inspection finding, a VAT control gap or a new Corporate Tax process. Scenario questions become easier to reason through.' },
            { title: 'Decide on English or Arabic early', text: 'The CIA is offered in Arabic. The Arabic exam moves to the 2025 syllabus on 28 December 2026, so make sure your material matches the version you will sit.' },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'CIA *Salary* Potential in the UAE by Job Role',
        intro: 'Pay depends on employer size and sector. These monthly ranges from the Cooper Fitch UAE Salary Guide 2025 show where internal audit careers in the UAE lead:',
        table: {
            columns: ['Role', 'Employer type', 'Monthly salary (AED)'],
            rows: [
                ['Internal Auditor', 'Not split by employer size', '11,000 – 16,000'],
                ['Internal Audit Manager', 'SMEs', '25,000 – 37,000'],
                ['Internal Audit Manager', 'Large local groups and multinationals', '31,000 – 41,000'],
                ['Internal Audit Director', 'SMEs', '63,000 – 81,000'],
                ['Internal Audit Director', 'Large local groups and multinationals', '61,000 – 81,000'],
                ['Chief Internal Auditor', 'Not split by employer size', '87,000 – 132,000'],
                ['Risk Consulting Manager', 'Big 4 firms', '31,000 – 39,000'],
                ['Compliance Manager', 'Not split by employer size', '33,000 – 40,000'],
            ],
        },
        note: 'Figures are basic salary plus fixed allowances and exclude bonuses. The guide does not isolate a CIA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [{ label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 }],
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
            'The IIA delivers the CIA at Pearson VUE test centres, not through online proctoring. Dubai and Abu Dhabi both have Pearson VUE centres; check the Pearson VUE locator for current IIA availability before booking.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*CIA Certification Cost* in UAE',
        intro: 'The IIA charges UAE candidates its standard USD prices, with no separate local price list. These are the CIA certification fees in UAE for the exam route, with approximate AED at the fixed rate of 3.6725:',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member'],
            rows: [
                ['CIA application', 'USD 120 (≈ AED 441)', 'USD 240 (≈ AED 881)'],
                ['Part 1 exam', 'USD 310 (≈ AED 1,138)', 'USD 445 (≈ AED 1,634)'],
                ['Part 2 exam', 'USD 280 (≈ AED 1,028)', 'USD 415 (≈ AED 1,524)'],
                ['Part 3 exam', 'USD 280 (≈ AED 1,028)', 'USD 415 (≈ AED 1,524)'],
                ['Total exam route', 'USD 990 (≈ AED 3,636)', 'USD 1,515 (≈ AED 5,564)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75', 'USD 75'],
                ['GPC CIA course fees in UAE', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published higher 2027 prices (for example, Part 1 rises to USD 355 for members and USD 475 for non-members). Check theiia.org for the price that applies on your registration date.',
            'IIA membership through the UAE Internal Auditors Association lowers exam fees and adds CPE events. Compare the membership cost with the savings before you register.',
            'Taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
        ],
    },

    comparison: {
        heading: 'CIA vs CISA vs IAP: Which Suits *UAE Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'IT audit, controls and information security', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control or security (some waivers)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'Auditors in banks, fintechs and technology-heavy entities', 'Graduates and career-changers starting out'],
                ['Fit in the UAE', 'Central Bank, SCA and government internal audit functions', 'Digital banks and DIFC/ADGM firms with technology risk', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If you want to lead an internal audit function, start with the CIA. If your audits are mostly about systems and cyber controls, look at the CISA, and some auditors eventually hold both. If you are new to audit, the IAP gets you started and counts toward the CIA later.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Gleim content on the 2025 syllabus', text: 'Gleim study material and practice questions aligned to the current exam are part of the programme.' },
            { title: 'Timed for Gulf schedules', text: 'Our CIA online training in UAE runs as weekend live sessions, and LMS access lets you catch up when audit season runs late.' },
            { title: 'Examples you will recognise', text: 'Your mentor connects the standards to regulator inspections, tax controls and fraud cases from real audit work.' },
            { title: 'Clear guidance before you pay', text: 'We explain eligibility, IIA fees and exam booking up front, so there are no surprises after you enrol.' },
            { title: 'Learners across the Gulf', text: 'Professionals from Abu Dhabi, Bahrain and Kuwait have trained with us, so you study alongside peers facing similar audit challenges.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CIA Course* in UAE',
        paragraph: 'Tell us where you are in your career and we will share upcoming batch dates, the programme fee and a study plan for your CIA training in UAE.',
    },

    testimonials: {
        heading: 'What Our *CIA Learners* Say',
        paragraph: 'Including professionals working in the UAE and across the Gulf.',
    },

    finalCta: {
        heading: 'Start Your *CIA Journey* in the UAE',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your UAE work schedule. One call with our advisors is enough to know if the CIA is right for you.',
        cta: 'Get My CIA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CIA certification cost in UAE?',
            answer: "The IIA's exam route costs about USD 1,515 (≈ AED 5,564) for non-members and USD 990 (≈ AED 3,636) for IIA members, covering the application and all three parts. Training is separate, so add the programme fee of whichever provider you choose to get your full CIA certification cost in UAE.",
        },
        {
            question: 'What are the CIA certification fees in UAE for IIA members?',
            answer: 'Members pay USD 120 to apply and USD 310, 280 and 280 for Parts 1, 2 and 3. The IIA has announced higher 2027 prices, so confirm the CIA certification fees in UAE on theiia.org before you register.',
        },
        {
            question: 'What are the CIA course fees in UAE at GPC?',
            answer: 'Our programme fee depends on the batch and the parts you need, so our advisors share the current CIA course fees in UAE together with what is included: live classes, Gleim material and mentor support. Use the Get Started button on this page to request it.',
        },
        {
            question: 'Can I take the CIA exam online from the UAE?',
            answer: 'No. The IIA delivers the CIA at Pearson VUE test centres, so you can prepare through CIA online training in UAE but must sit each exam in person, for example at a centre in Dubai or Abu Dhabi.',
        },
        {
            question: 'Is there an online CIA course UAE professionals can follow on weekends?',
            answer: 'Yes. Our online CIA course UAE learners join runs as live weekend classes with LMS access, which suits the Saturday–Sunday weekend. Only the exams themselves must be taken at a test centre.',
        },
        {
            question: 'How long does it take to complete the CIA?',
            answer: 'You have 3 years from acceptance to pass all three parts. Among our learners, the fastest have cleared all three parts in 3 to 9 months. With steady CIA exam preparation UAE professionals can plan one part at a time around their audit calendar.',
        },
        {
            question: 'Is the CIA exam available in Arabic?',
            answer: 'Yes. The Arabic exam follows the 2019 syllabus until 27 December 2026 and moves to the 2025 syllabus on 28 December 2026. If you plan to sit in Arabic, make sure your study material matches the version on your exam date.',
        },
        {
            question: 'Do I need a degree to become a CIA?',
            answer: "Not to get started. Without a degree, The IIA's route is to pass the IAP within 2 years and then apply for the CIA. A good CIA certification course UAE learners can rely on will check your eligibility before you enrol.",
        },
        {
            question: 'How do I choose the best CIA training provider in UAE?',
            answer: "Whether you pick an online provider or a CIA training institute in UAE with a classroom, check five things: IIA learning-partner status, material aligned to the 2025 syllabus, who teaches the live classes, support between sessions, and a clear split between IIA fees and the provider's own fee. That checklist tells you more than any 'best CIA training provider in UAE' label.",
        },
        {
            question: 'Is the CIA worth it in the UAE?',
            answer: "For an internal audit career, usually yes. Central Bank, SCA and government rules all require dedicated internal audit functions, and Cooper Fitch's 2025 guide puts Chief Internal Auditor pay at AED 87,000–132,000 a month. The CIA course in UAE is the most direct preparation for that path.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "CIA course in UAE from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in the UAE",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for UAE",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Dubai',
            },
        ],
    },
};

export default ciaUae;
