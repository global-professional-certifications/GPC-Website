import type { LocationPageContent } from '../types';

/*
 * CIA course in Canada. Same copy as cia-uae.ts, with the course and location
 * swapped and UAE-only facts replaced by Canadian equivalents.
 *
 * Facts checked 2026-12-14 against:
 *  - theiia.org: CIA page (eligibility, exam structure, languages incl.
 *    French), cia2025 syllabus, pricing and 2027 pricing pages (IIA fees as in
 *    cia-uae.ts, checked 2026-12-02).
 *  - pearsonvue.com/iia (IIA exams at Pearson VUE test centres); Pearson VUE
 *    centre list naming Toronto, Montreal and Vancouver sites.
 *  - theiia.org/en/affiliates/canada/about-us (IIA Canada: 12 chapters).
 *  - OSFI Corporate Governance Guideline (2018): internal audit is an
 *    Oversight Function; heads independent from operational management; board
 *    approves the internal audit plan.
 *  - CSA National Instrument 52-109 (CEO and CFO certify annual and interim
 *    filings, evaluate ICFR and disclose conclusions in the MD&A).
 *  - Treasury Board Policy and Directive on Internal Audit (deputy heads
 *    designate a CAE; departmental audit committee with a majority of external
 *    members; CAE qualification: recognised internal auditor certification or
 *    professional accounting designation).
 *  - Robert Half Canada job-details pages (projected starting salaries, national
 *    low / mid / high, CAD), read 2026-12-14.
 *  - USD/CAD about 1.40 (Finder, 5 Nov 2026: 1.4020).
 * GPC claims (IIA India Authorized Learning Partner, Gleim, weekend live
 * classes, Arpit Garg CA CIA CISA, 1,500+ professionals, 6+ years, learners in
 * India and the Gulf) come from content already published on this site. No GPC
 * office in Canada is claimed, and no Canadian learner is named.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const RH_CA = 'https://www.roberthalf.com/ca/en/job-details';

const ciaCanada: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-canada',
    course: 'cia',
    country: 'Canada',
    countryCode: 'ca',

    seo: {
        title: 'CIA Course in Canada | CIA Training, Fees & Exam Prep | GPC',
        description: 'CIA course in Canada for working auditors: live online CIA training, Gleim 2025 syllabus content, IIA fees in CAD, eligibility, salaries and exam centre guidance.',
        keywords: [
            'CIA course in Canada',
            'CIA training in Canada',
            'CIA certification course Canada',
            'CIA exam preparation Canada',
            'CIA training institute in Canada',
            'CIA certification fees in Canada',
            'Best CIA training provider in Canada',
            'CIA course fees in Canada',
            'CIA online training in Canada',
            'CIA certification cost in Canada',
            'Online CIA course Canada',
        ],
    },

    hero: {
        h1: '*CIA Course in Canada* Built Around a Busy Audit Calendar',
        intro: 'Year-end closes, OSFI reviews and ICFR certification work leave Canadian auditors little time to study. Our CIA course in Canada gives you live online classes on weekends, Gleim material on the 2025 syllabus and a mentor tracking your progress part by part, so you can walk into a Pearson VUE centre in Toronto, Montreal or Vancouver ready for all three exams.',
        cta: 'Talk to a CIA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CIA Certification*?',
        paragraph: "The Certified Internal Auditor (CIA) is The IIA's designation for internal auditors, earned by passing three exams covering standards, engagement work and audit leadership.",
    },

    fit: {
        heading: 'Is the *CIA* Really Right for You in Canada?',
        intro: 'Before you invest in CIA training in Canada, check whether your situation matches one of these. The CIA tends to pay off fastest when:',
        bullets: [
            'You are an external auditor at a Big 4 or mid-tier firm in Toronto, Montreal, Calgary or Vancouver and want to move in-house without restarting as a junior.',
            'You work in a bank or insurer regulated by OSFI, whose Corporate Governance Guideline treats internal audit as an oversight function whose head should be independent from operational management.',
            'You support a federal department that follows the Treasury Board Policy on Internal Audit, where the chief audit executive needs a recognised internal auditor certification or a professional accounting designation.',
            'You handle finance, controls or compliance at a listed company and keep getting pulled into control reviews because your CEO and CFO certify internal control over financial reporting under National Instrument 52-109.',
            'You already hold a CPA, ACCA or CA and want a credential that says internal audit, not just accounting.',
            'You are aiming for audit manager, director or Chief Audit Executive roles, where the CIA is the credential most directly tied to the job.',
            'It is probably not your first step if you are a recent graduate with no audit experience. The IAP is the better starting point, and it waives CIA Part 1 later.',
        ],
        cta: 'Check If the CIA Fits Me',
    },

    eligibility: {
        heading: '*CIA Eligibility* Requirements in Canada',
        intro: 'The IIA sets one global standard, so Canadian candidates qualify through the same mix of education, experience and professional credentials.',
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
            'Canadian regulators spell out what oversight must look like. OSFI expects federally regulated banks and insurers to keep internal audit independent from operational management, with the board approving the internal audit plan, and listed companies must have their CEO and CFO evaluate internal control over financial reporting under NI 52-109. Employers want proof you can work to that standard, and a certificate of attendance does not give it.',
            "The CIA is assessed against The IIA's Global Internal Audit Standards, the same standards a quality assessment review measures an audit function against. A short course shows you attended; three proctored exams show you can plan an engagement, evaluate evidence and report to an audit committee.",
            'It also travels with you. Canadian careers often move between provinces, the US and overseas, and a CIA earned here is recognised wherever The IIA operates, so the effort is not tied to one employer or one province.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *The IIA* and Gleim',
        paragraph: 'Global Professional Certifications is an IIA India Authorized Learning Partner, and our CIA programme is built on Gleim CIA Review, updated for the 2025 syllabus. You learn from material written around the current exam blueprint, while your mentor adds examples from banking, public-sector and listed-company audits that standard textbooks rarely cover.',
        whyItMatters: "Why it matters: an authorised partner has to keep its teaching aligned with what The IIA actually examines, and Gleim's question bank mirrors the format you will meet at the test centre. That alignment is the first thing to check in any CIA training institute in Canada, because it decides whether your limited study hours go to tested content or to outdated notes.",
    },

    syllabus: {
        heading: 'The CIA *Syllabus*: What Each Part Covers',
        intro: 'Since 28 May 2025 the English-language exam follows the new syllabus aligned to the Global Internal Audit Standards, so any CIA certification course Canada candidates choose should teach this version. Weightings show how much of each exam a domain carries:',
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
        heading: '*CIA Exam Preparation* Canada: Six Habits That Survive Audit Season',
        intro: 'Good CIA exam preparation Canada professionals can sustain depends less on raw study hours and more on a plan that survives quarter-end. Six things make the difference:',
        points: [
            { title: 'Book your exam window early', text: 'Each exam registration is valid for 180 days. Choose a Pearson VUE date first, then plan backwards so audit season does not swallow your preparation.' },
            { title: 'Start with the part closest to your job', text: 'Parts can be taken in any order. If you already plan and run engagements, Part 2 may feel closest to your day job and give you early momentum.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'Our online CIA course Canada learners join runs as weekend live classes with every session recorded. Ask your advisor how batch timing falls in your time zone, and keep weekday evenings for short MCQ sessions.' },
            { title: 'Practise in the real format', text: "Work through Gleim's question bank under timed conditions: 150 minutes for Part 1, 120 for Parts 2 and 3. Review every wrong answer until you can explain why the right option wins." },
            { title: 'Map standards to Canadian situations', text: 'Link each topic to something you have seen: an OSFI supervisory finding, an ICFR control gap behind an NI 52-109 certification or a departmental audit committee review. Scenario questions become easier to reason through.' },
            { title: 'Decide on English or French early', text: 'The CIA is also offered in French. Check The IIA’s language page for the syllabus version each language follows on your date, so your material matches the paper you will sit.' },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'CIA *Salary* Potential in Canada by Job Role',
        intro: 'Pay depends on employer size, sector and city. These annual projections from Robert Half Canada show where internal audit careers in Canada lead:',
        table: {
            columns: ['Role', 'Robert Half data', 'Annual range (CAD)', 'Mid-point (CAD)'],
            rows: [
                ['Internal Auditor', 'National', '85,250 – 112,500', '99,750'],
                ['Senior Internal Auditor', 'National', '94,750 – 131,750', '113,500'],
                ['Senior Compliance Analyst', 'National', '89,250 – 131,000', '110,750'],
                ['Internal Audit Manager', 'National', '113,000 – 148,000', '133,750'],
                ['Internal Audit Manager', 'Toronto', '117,859 – 154,364', '139,501'],
                ['Internal Audit Director', 'National', '135,000 – 175,000', '150,250'],
                ['Chief Audit Executive', 'National', '154,000 – 237,000', '195,500'],
            ],
        },
        note: 'Figures are Robert Half’s projected starting salaries (low to high, with the mid-point) and exclude bonuses and benefits. Robert Half does not isolate a CIA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [
            { label: 'Robert Half Canada, Internal Auditor', url: `${RH_CA}/internal-auditor` },
            { label: 'Robert Half Canada, Internal Audit Manager', url: `${RH_CA}/internal-audit-manager` },
            { label: 'Robert Half Canada, Internal Audit Director', url: `${RH_CA}/internal-audit-director` },
            { label: 'Robert Half Canada, Chief Audit Executive', url: `${RH_CA}/chief-audit-executive` },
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
            'The IIA delivers the CIA at Pearson VUE test centres, not through online proctoring. Pearson VUE has centres in major Canadian cities such as Toronto, Montreal and Vancouver; check the Pearson VUE locator for current IIA availability before booking.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: '*CIA Certification Cost* in Canada',
        intro: 'The IIA charges Canadian candidates its standard USD prices. These are the CIA certification fees in Canada for the exam route, with approximate CAD at about 1.40 Canadian dollars to the US dollar (November 2026):',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member'],
            rows: [
                ['CIA application', 'USD 120 (≈ CAD 168)', 'USD 240 (≈ CAD 336)'],
                ['Part 1 exam', 'USD 310 (≈ CAD 434)', 'USD 445 (≈ CAD 623)'],
                ['Part 2 exam', 'USD 280 (≈ CAD 392)', 'USD 415 (≈ CAD 581)'],
                ['Part 3 exam', 'USD 280 (≈ CAD 392)', 'USD 415 (≈ CAD 581)'],
                ['Total exam route', 'USD 990 (≈ CAD 1,386)', 'USD 1,515 (≈ CAD 2,121)'],
                ['Reschedule or cancel (Pearson VUE)', 'USD 75', 'USD 75'],
                ['GPC CIA course fees in Canada', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published higher 2027 prices (for example, Part 1 rises to USD 355 for members and USD 475 for non-members). Check theiia.org for the price that applies on your registration date.',
            'IIA membership through IIA Canada and its 12 chapters lowers exam fees and adds CPE events. Compare the membership cost with the savings before you register.',
            'The exchange rate moves daily, and taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'IIA Canada, about us', url: 'https://theiia.org/en/affiliates/canada/about-us' },
        ],
    },

    comparison: {
        heading: 'CIA vs CISA vs IAP: Which Suits *Canadian Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'IT audit, controls and information security', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control or security (some waivers)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'Auditors in banks, fintechs and technology-heavy entities', 'Graduates and career-changers starting out'],
                ['Fit in Canada', 'OSFI-regulated institutions, listed companies and federal internal audit', 'OSFI B-13 technology and cyber risk reviews', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If you want to lead an internal audit function, start with the CIA. If your audits are mostly about systems and cyber controls, look at the CISA, and some auditors eventually hold both. If you are new to audit, the IAP gets you started and counts toward the CIA later.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Gleim content on the 2025 syllabus', text: 'Gleim study material and practice questions aligned to the current exam are part of the programme.' },
            { title: 'Live online, with recordings', text: 'Our CIA online training in Canada runs as weekend live sessions, and every session is recorded, so a time-zone clash or late fieldwork does not set you back.' },
            { title: 'Examples you will recognise', text: 'Your mentor connects the standards to regulator inspections, control testing and fraud cases from real audit work.' },
            { title: 'Clear guidance before you pay', text: 'We explain eligibility, IIA fees and exam booking up front, so there are no surprises after you enrol.' },
            { title: 'Learners from India, the Gulf and beyond', text: 'Professionals from India, Abu Dhabi, Bahrain and Kuwait have trained with us, so you study alongside peers from different audit environments.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CIA Course* in Canada',
        paragraph: 'Tell us where you are in your career and we will share upcoming batch dates, the programme fee and a study plan for your CIA training in Canada.',
    },

    testimonials: {
        heading: 'What Our *CIA Learners* Say',
        paragraph: 'Working auditors from India, the Gulf and beyond on how they prepared.',
    },

    finalCta: {
        heading: 'Start Your *CIA Journey* in Canada',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your Canadian work schedule. One call with our advisors is enough to know if the CIA is right for you.',
        cta: 'Get My CIA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CIA certification cost in Canada?',
            answer: "The IIA's exam route costs about USD 1,515 (≈ CAD 2,121) for non-members and USD 990 (≈ CAD 1,386) for IIA members, covering the application and all three parts. Training is separate, so add the programme fee of whichever provider you choose to get your full CIA certification cost in Canada.",
        },
        {
            question: 'What are the CIA certification fees in Canada for IIA members?',
            answer: 'Members pay USD 120 to apply and USD 310, 280 and 280 for Parts 1, 2 and 3. The IIA has announced higher 2027 prices, so confirm the CIA certification fees in Canada on theiia.org before you register.',
        },
        {
            question: 'What are the CIA course fees in Canada at GPC?',
            answer: 'Our programme fee depends on the batch and the parts you need, so our advisors share the current CIA course fees in Canada together with what is included: live classes, Gleim material and mentor support. Use the Get Started button on this page to request it.',
        },
        {
            question: 'Can I take the CIA exam online from Canada?',
            answer: 'No. The IIA delivers the CIA at Pearson VUE test centres, so you can prepare through CIA online training in Canada but must sit each exam in person, for example at a centre in Toronto, Montreal or Vancouver.',
        },
        {
            question: 'Is there an online CIA course Canada professionals can follow on weekends?',
            answer: 'Yes. Our online CIA course Canada learners join runs as live weekend classes with every session recorded, so a clash with your time zone never means a missed topic. Only the exams themselves must be taken at a test centre.',
        },
        {
            question: 'How long does it take to complete the CIA?',
            answer: 'You have 3 years from acceptance to pass all three parts. Among our learners, the fastest have cleared all three parts in 3 to 9 months. With steady CIA exam preparation Canada professionals can plan one part at a time around their audit calendar.',
        },
        {
            question: 'Is the CIA exam available in French?',
            answer: 'Yes, French is one of the CIA exam languages. The IIA moves each language to the 2025 syllabus on its own schedule, so check its language page for the version on your exam date and make sure your study material matches it.',
        },
        {
            question: 'Do I need a degree to become a CIA?',
            answer: "Not to get started. Without a degree, The IIA's route is to pass the IAP within 2 years and then apply for the CIA. A good CIA certification course Canada learners can rely on will check your eligibility before you enrol.",
        },
        {
            question: 'How do I choose the best CIA training provider in Canada?',
            answer: "Whether you pick an online provider or a CIA training institute in Canada with a classroom, check five things: IIA learning-partner status, material aligned to the 2025 syllabus, who teaches the live classes, support between sessions, and a clear split between IIA fees and the provider's own fee. That checklist tells you more than any 'best CIA training provider in Canada' label.",
        },
        {
            question: 'Is the CIA worth it in Canada?',
            answer: "For an internal audit career, usually yes. OSFI, securities and federal rules all rely on independent internal audit, and Robert Half Canada projects Chief Audit Executive starting pay at CAD 154,000–237,000 a year. The CIA course in Canada is the most direct preparation for that path.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: "CIA course in Canada from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Canada",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Canada",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                // No timezone: classes follow an India-based schedule and the country spans
                // several time zones (advisors confirm local timing), so none is stated.
            },
        ],
    },
};

export default ciaCanada;
