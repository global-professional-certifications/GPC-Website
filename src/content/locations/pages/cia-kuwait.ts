import type { LocationPageContent } from '../types';

/*
 * CIA course in Kuwait.
 *
 * Facts checked 2026-12-03 against: theiia.org (CIA eligibility, exam
 * structure, languages incl. the Arabic 2025-syllabus switch on 28 Dec 2026,
 * pricing and 2027 pricing pages), theiia.org IIA Kuwait chapter page,
 * pearsonvue.com/iia, the IIA Kuwait / Protiviti "Kuwait Pulse of Internal
 * Audit Survey 2022" (CMA Executive Bylaws require an internal audit function
 * in all listed companies; 19% of respondents had no IT auditor; CIA the most
 * reported certification), Baker Tilly Kuwait (Internal Audit Officer is a
 * CMA registered position; independent IA review every 3 years), CBK press
 * releases (2019 bank corporate governance rules; 2016 Shariah supervisory
 * governance instructions covering internal and external Shariah audit),
 * State Audit Bureau mandate (Law 30/1964, entities >= 50% state-owned),
 * EY / KPMG alerts on Kuwait's 15% DMTT (Decree-Law 157/2024), PwC GCC
 * indirect tax roundup Q3 2026 (no VAT in Kuwait), Kuwait Friday-Saturday
 * weekend (since 2007), USD/KWD ~0.311 (late Oct-Nov 2026 reference rates).
 *
 * Salary: Hays GCC Salary Guide 2025 and Robert Walters Middle East 2025
 * survey were checked and carry no Kuwait internal audit figures; Cooper
 * Fitch publishes UAE/KSA only. Rows therefore come from Paylab Kuwait and
 * Payscale Kuwait (self-reported databases) and are labelled as such.
 * Director / CAE rows dropped: no credible Kuwait figure found.
 *
 * GPC claims (mentor, 1,500+ learners, 6+ years, Gleim, 1,000+ MCQs, weekend
 * live classes with recordings, IIA India Authorized Learning Partner,
 * learners in Bahrain and Abu Dhabi) come from content already published on
 * this site. The site does not mention Kuwait learners, so none are claimed,
 * and no GPC office or classroom in Kuwait is implied.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';

const ciaKuwait: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-kuwait',
    course: 'cia',
    country: 'Kuwait',
    countryCode: 'kw',

    seo: {
        title: 'CIA Course in Kuwait | Live Online CIA Training & Fees | GPC',
        description: 'CIA course in Kuwait for auditors in banks, listed companies and state entities: live online classes, Gleim 2025 content, IIA fees in KWD, eligibility and exam tips.',
        keywords: [
            'CIA course in Kuwait',
            'CIA training in Kuwait',
            'CIA certification course Kuwait',
            'CIA exam preparation Kuwait',
            'CIA training institute in Kuwait',
            'CIA certification fees in Kuwait',
            'Best CIA training provider in Kuwait',
            'CIA course fees in Kuwait',
            'CIA online training in Kuwait',
            'CIA certification cost in Kuwait',
            'Online CIA course Kuwait',
        ],
    },

    hero: {
        h1: 'Your *CIA Course in Kuwait*, Built for Regulated Audit Teams',
        intro: 'Whether you report to a CMA-regulated audit committee, face CBK inspectors or answer State Audit Bureau findings, the bar for internal audit in Kuwait keeps rising. Our CIA course in Kuwait pairs live online classes with Gleim material on the 2025 syllabus and a mentor who keeps you on track, so you can clear all three parts without stepping back from work.',
        cta: 'Speak to a CIA Advisor',
    },

    whatIs: {
        heading: 'Understanding the *CIA certification*',
        paragraph: 'The Certified Internal Auditor (CIA) is the designation The IIA awards to internal auditors who pass three computer-based exams on standards, engagements and function leadership.',
    },

    fit: {
        heading: 'Who Gets the Most Out of the *CIA Certification* in Kuwait?',
        intro: 'CIA training in Kuwait tends to pay back fastest for people in one of these positions:',
        bullets: [
            'You work in the internal audit unit of a Boursa Kuwait-listed company, where CMA rules require an internal audit function and the Internal Audit Officer is a CMA-registered position.',
            'You audit a conventional or Islamic bank and want to work to the same standard the board audit committee and Central Bank of Kuwait inspectors expect.',
            'You sit in a ministry, public authority or majority state-owned company, where your work is later tested by the State Audit Bureau.',
            'You are leaving an external audit firm in Kuwait City for an in-house role and need a credential that is about internal audit, not financial statement audit.',
            'You handle risk, compliance or Sharia review and keep being drawn into internal audit engagements without formal audit training.',
            'You already hold ACCA, a CA or a CPA and want to lead an audit function rather than review accounts.',
            'Probably not yet: if you have just graduated with no audit exposure, the IAP is the gentler first step, and it later waives CIA Part 1.',
        ],
        cta: 'Ask Whether the CIA Suits My Role',
    },

    eligibility: {
        heading: '*CIA Entry Routes* for Kuwait Candidates: Do You Qualify?',
        intro: 'Kuwait has no separate rules: The IIA applies one global standard, combining your degree, audit experience and any qualifying professional credentials.',
        table: {
            columns: ['Your starting point', 'What The IIA asks for', 'Exams you sit'],
            rows: [
                ["Master's degree", '1 year of internal audit or related work', 'Parts 1, 2 and 3'],
                ["Bachelor's degree", '2 years of internal audit or related work', 'Parts 1, 2 and 3'],
                ['Current IAP holder', 'Experience set by your education level (5 years without a degree)', 'Parts 2 and 3 (Part 1 waived)'],
                ['No degree yet, or still studying', 'Pass the IAP within 2 years of applying', 'IAP first, then the CIA'],
                ['Qualified ACCA member', 'Education and experience both waived', 'Parts 1, 2 and 3'],
                ['Active US CPA licence', 'Education waived; experience still needed', 'Parts 1, 2 and 3'],
                ['Active CPA/CA from an approved body, or active CISA', 'Challenge Exam eligibility criteria', 'A single CIA Challenge Exam'],
            ],
        },
        note: 'Related work counts: risk management, compliance, quality assurance, external audit and internal control roles all qualify. You will also need proof of education and a valid government-issued photo ID.',
    },

    whyNotGeneric: {
        heading: 'Why a Short Audit Course Is Not Enough in *Kuwait*',
        paragraphs: [
            "Kuwait's regulators have written internal audit into the rulebook. The Capital Markets Authority's Executive Bylaws require every listed company to have an internal audit function, and they define its reporting line and the qualifications expected of the Internal Audit Officer. A workshop attendance certificate does not show an audit committee that you can meet that standard.",
            'Scrutiny also comes from outside the function. Listed companies and CMA-licensed firms must have their internal audit unit assessed every three years by a firm other than their external auditor, and the State Audit Bureau reviews ministries and companies in which the state holds at least half the capital. The CIA is examined against the Global Internal Audit Standards, the same yardstick those assessments use.',
            "Islamic banking adds another layer. The Central Bank of Kuwait's Shariah supervisory governance instructions require both internal and external Shariah audit. The CIA does not replace Shariah expertise, but its planning, evidence and reporting discipline is exactly what that work relies on.",
        ],
    },

    accreditation: {
        heading: 'Our Link to *The IIA* and Gleim, and Why It Counts',
        paragraph: 'GPC is an IIA India Authorized Learning Partner, and every CIA batch is taught with Gleim CIA Review, fully revised for the 2025 syllabus. That gives working professionals in Kuwait notes and questions written to the current blueprint, while live sessions translate the standards into the CMA, CBK and State Audit Bureau situations you deal with at work.',
        whyItMatters: 'Why it counts: syllabus changes are where outdated notes cost candidates marks. A learning partner using current Gleim material has to keep pace with what The IIA examines, and that is the first thing to test before you trust any CIA training institute in Kuwait with your limited evenings and weekends.',
    },

    syllabus: {
        heading: 'Inside the Latest *CIA Syllabus*, Part by Part',
        intro: "The English exam has followed the syllabus aligned to the Global Internal Audit Standards since 28 May 2025, and the Arabic exam switches on 28 December 2026. Any CIA certification course Kuwait candidates sign up for should teach this version. Percentages show each domain's share of the exam:",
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
        cta: 'Reserve a Seat in the Next CIA Batch',
        sources: [
            { label: 'The IIA, CIA exam syllabus', url: 'https://www.theiia.org/en/certifications/cia/exam-prep-resources/exam-syllabus/' },
            { label: 'The IIA, CIA 2025 changes', url: 'https://www.theiia.org/cia2025' },
        ],
    },

    preparation: {
        heading: 'A Six-Step *Study Plan* for Working Auditors in Kuwait',
        intro: 'Time, not motivation, is usually what runs out. CIA exam preparation Kuwait professionals can keep up through year-end and audit committee cycles rests on six habits:',
        points: [
            { title: 'Plan around your busiest months', text: 'Mark out year-end close, audit committee meetings and regulator visits, then schedule each exam outside them. Every registration gives you 180 days to sit.' },
            { title: 'Lead with the part you already live', text: 'You choose the order. If you plan fieldwork and draft reports every week, Part 2 builds on your routine; if you own the audit plan, Part 3 may be the natural opener.' },
            { title: 'Work with the Friday–Saturday weekend', text: 'Our online CIA course Kuwait learners join runs as live weekend classes with every session recorded. Ask our advisors how the current timetable lines up with your days off, and use the recording for any clash.' },
            { title: 'Drill questions at exam pace', text: 'Part 1 gives you 150 minutes for 125 questions; Parts 2 and 3 give you 120 minutes for 100. Timed Gleim sets build that rhythm, and a weekly error log stops you repeating mistakes.' },
            { title: 'Anchor theory in Kuwaiti cases', text: 'Link each domain to something real: a CMA comment on your audit unit, a CBK inspection point, a Shariah audit observation or new controls for the 15% Domestic Minimum Top-up Tax on large multinational groups.' },
            { title: 'Settle your exam language now', text: 'The CIA is offered in Arabic. From 28 December 2026 the Arabic exam follows the 2025 syllabus, so check that your notes match the version in force on your exam date.' },
        ],
        cta: 'Build My Study Plan with an Advisor',
    },

    salary: {
        heading: 'What Internal Audit Roles *Pay* in Kuwait',
        intro: 'Major recruiter guides for the Gulf, including the Hays GCC and Robert Walters Middle East 2025 editions, do not publish Kuwait-specific internal audit figures, so these ranges come from self-reported salary databases. Treat them as a rough guide:',
        table: {
            columns: ['Role', 'Source and basis', 'Approx. monthly pay (KWD)'],
            rows: [
                ['Internal Auditor (banking)', 'Paylab Kuwait: gross monthly pay, middle 80% of reports', '605 – 1,683'],
                ['Internal Audit Manager', 'Payscale Kuwait: annual base salary of KWD 15,000–22,000 (25th–75th percentile), divided by 12', '1,250 – 1,830'],
            ],
        },
        note: 'Paylab shows gross monthly pay as reported by employees; Payscale shows base salary only, with bonuses listed separately. Neither isolates a premium for CIA holders, and senior-role samples are too thin to quote, so we have left out director and Chief Audit Executive rows. The CIA helps you compete for the next role; it does not guarantee a set salary.',
        sources: [
            { label: 'Paylab Kuwait, Internal Auditor (banking)', url: 'https://www.paylab.com/kw/salaryinfo/banking/internal-auditor' },
            { label: 'Payscale, Internal Auditing Manager salary in Kuwait', url: 'https://www.payscale.com/research/KW/Job=Internal_Auditing_Manager/Salary' },
        ],
    },

    examStructure: {
        heading: 'How the *CIA Exams* Are Set and Scored',
        intro: 'Each part is a computer-based multiple-choice exam, and you decide the order.',
        table: {
            columns: ['Exam part', 'Questions', 'Duration', 'Score needed to pass'],
            rows: [
                ['Part 1: Internal Audit Fundamentals', '125', '150 minutes', '600 on a 250–750 scale'],
                ['Part 2: Internal Audit Engagement', '100', '120 minutes', '600 on a 250–750 scale'],
                ['Part 3: Internal Audit Function', '100', '120 minutes', '600 on a 250–750 scale'],
            ],
        },
        notes: [
            'Once accepted into the programme you have 3 years to pass every part, and each exam registration lasts 180 days.',
            'Results are released within 3 weeks, and a part you do not pass can be retaken after 30 days.',
            'The exams are delivered at Pearson VUE test centres, not online. Pearson VUE has authorised centres in Kuwait, but not every centre offers IIA exams, so check the Pearson VUE locator for current availability before you register.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'Your *CIA Certification Cost* in Kuwait',
        intro: 'The IIA bills Kuwait candidates in US dollars at its standard global prices. These are the CIA certification fees in Kuwait for the exam route, with approximate KWD at 0.311 per USD (late-2026 market rate; the dinar is pegged to an undisclosed currency basket, so the figure moves slightly):',
        table: {
            columns: ['Fee', 'IIA member', 'Non-member'],
            rows: [
                ['Programme application', 'USD 120 (≈ KWD 37)', 'USD 240 (≈ KWD 75)'],
                ['Part 1 exam', 'USD 310 (≈ KWD 96)', 'USD 445 (≈ KWD 138)'],
                ['Part 2 exam', 'USD 280 (≈ KWD 87)', 'USD 415 (≈ KWD 129)'],
                ['Part 3 exam', 'USD 280 (≈ KWD 87)', 'USD 415 (≈ KWD 129)'],
                ['Exam route total', 'USD 990 (≈ KWD 308)', 'USD 1,515 (≈ KWD 471)'],
                ['Pearson VUE reschedule or cancellation', 'USD 75 (≈ KWD 23)', 'USD 75 (≈ KWD 23)'],
                ['GPC CIA course fees in Kuwait', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: members pay USD 145 to apply and USD 355, 325 and 325 for the three parts (USD 1,150 in total); non-members pay USD 195, 475, 435 and 435 (USD 1,540). Check theiia.org for the price on your registration date.',
            'Kuwait has not introduced VAT, but The IIA states that applicable local taxes may be collected, so your checkout total can differ.',
            'IIA membership, which links you to the IIA Kuwait chapter, lowers your exam fees. Compare the membership cost with the saving before you register.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'The IIA, Kuwait chapter', url: 'https://www.theiia.org/en/chapters/international/kuwait/' },
        ],
    },

    comparison: {
        heading: 'CIA, CISA or IAP: The Right Fit for *Kuwait* Careers',
        intro: "In IIA Kuwait and Protiviti's 2022 pulse survey, 19% of respondents said their internal audit function had no IT auditor, while the CIA was the certification respondents held most often. That split is why the choice matters:",
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it proves', 'You can run and lead internal audit across the organisation', 'You can audit IT systems, controls and security', 'You understand internal audit fundamentals'],
                ['Exam format', 'Three parts, or one Challenge Exam if eligible', 'One exam', 'One exam'],
                ['Experience', '1–2 years for degree holders', '5 years in IS audit, control or security (waivers available)', 'None'],
                ['Typical holder', 'Senior auditors moving to manager or head of internal audit', 'IT auditors and technology risk specialists', 'Graduates and people switching into audit'],
                ['Where it fits in Kuwait', 'Internal audit units at listed companies, banks and state-linked entities', 'Audit teams closing the IT audit skills gap', 'A first credential that later waives CIA Part 1'],
            ],
        },
        verdict: 'If you want to lead an internal audit unit, including the CMA-registered Internal Audit Officer role, the CIA is the direct route. If most of your engagements test systems, access and cyber controls, the CISA fits better, and plenty of auditors add it after the CIA. New to audit? The IAP builds the base and counts toward the CIA.',
    },

    whyGpc: {
        heading: 'What You Get When You Train with *GPC*',
        points: [
            { title: 'A mentor who holds the credential', text: 'Classes are led by Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years.' },
            { title: 'Gleim material on the current syllabus', text: 'Gleim CIA Review content and 1,000+ relevant MCQs aligned to the 2025 exam come with the programme.' },
            { title: 'Live online, with recordings', text: 'Our CIA online training in Kuwait runs as live weekend classes with full recordings, so a late audit committee meeting never costs you a topic.' },
            { title: 'Examples from real engagements', text: 'Your mentor ties each standard to regulatory reviews, fraud cases and audit committee reporting drawn from actual audit work.' },
            { title: 'Straight answers before you enrol', text: 'We walk you through eligibility, IIA fees in KWD and exam booking up front, so you know the full cost before committing.' },
            { title: 'Gulf peers in your cohort', text: 'Professionals working in Bahrain and Abu Dhabi have prepared with us, so you study alongside people facing similar regional audit pressures.' },
        ],
    },

    enquiry: {
        heading: 'Request Batch Dates and *Fees*',
        paragraph: 'Share your current role and target exam date, and an advisor will send the next batch calendar, the CIA course fees in Kuwait and a part-by-part plan for your CIA training in Kuwait.',
    },

    testimonials: {
        heading: 'Hear from *Learners* Who Cleared the CIA',
        paragraph: 'Including professionals preparing from across the Gulf.',
    },

    finalCta: {
        heading: 'Ready to Begin the *CIA* from Kuwait?',
        paragraph: 'Tell us your role, experience and target date, and we will map out a realistic route through all three CIA parts, with live classes timed to fit a working week in Kuwait.',
        cta: 'Plan My CIA Route',
    },

    faqs: [
        {
            question: 'What is the total CIA certification cost in Kuwait?',
            answer: "On the exam route, non-members pay about USD 1,515 (≈ KWD 471) and IIA members about USD 990 (≈ KWD 308) for the application and all three parts. Add your training provider's fee to reach the full CIA certification cost in Kuwait, and note that The IIA's 2027 prices are higher.",
        },
        {
            question: 'How are CIA certification fees in Kuwait paid, and in which currency?',
            answer: 'The IIA charges in US dollars, paid online when you apply and when you register for each part, and your card issuer converts the amount to dinars. Because CIA certification fees in Kuwait follow The IIA\'s global price list, there is no separate local rate.',
        },
        {
            question: 'What are the CIA course fees in Kuwait at GPC?',
            answer: 'They depend on the batch and how many parts you need, so our advisors share the current CIA course fees in Kuwait together with what is included: live classes, recordings, Gleim material and mentor support. Use the Get Started button on this page to request them.',
        },
        {
            question: 'Can I complete the CIA online from Kuwait?',
            answer: 'You can prepare entirely through CIA online training in Kuwait, and our online CIA course Kuwait learners attend live from home or office. The exams themselves are delivered only at Pearson VUE test centres, so check the locator for a centre in Kuwait that offers IIA exams.',
        },
        {
            question: 'Is the CIA exam offered in Arabic?',
            answer: 'Yes. The Arabic exam moves from the 2019 syllabus to the 2025 syllabus on 28 December 2026. If you plan to sit in Arabic, confirm that your study material matches the version in force on your exam date.',
        },
        {
            question: 'Should I choose the CIA or the CISA in Kuwait?',
            answer: "Choose the CIA if you want to lead an internal audit function, and the CISA if your work centres on IT systems, access and cyber controls. With some Kuwaiti audit functions reporting no IT auditor at all in IIA Kuwait's 2022 survey, holding both can become a strong combination over time.",
        },
        {
            question: 'How long does the CIA take alongside a full-time job?',
            answer: 'The IIA gives you 3 years from acceptance to pass all three parts, and each registration lasts 180 days. Most people take one part at a time; the pace of CIA exam preparation Kuwait auditors can sustain depends on workload, which is why our advisors build the plan around your calendar.',
        },
        {
            question: 'Can I start the CIA without a degree or audit experience?',
            answer: 'Yes, through the IAP. Pass it within 2 years of applying and you can enter the CIA programme with Part 1 waived. Any CIA certification course Kuwait candidates rely on should confirm your route before you pay.',
        },
        {
            question: 'How do I find the best CIA training provider in Kuwait?',
            answer: "Look past the label and check the evidence: IIA learning-partner status, material on the 2025 syllabus, who teaches the live sessions, recordings for missed classes, and a clear split between IIA fees and the provider's fee. Whether it is online or a classroom CIA training institute in Kuwait, those checks reveal the best CIA training provider in Kuwait for you.",
        },
        {
            question: 'Is the CIA worth it for a career in Kuwait?',
            answer: 'If you plan to stay in internal audit, usually yes. CMA rules require listed companies to keep an internal audit function, banks answer to the Central Bank of Kuwait, and state entities face the State Audit Bureau, so demand for proven internal audit skills is built into the system. A CIA course in Kuwait is the most direct way to show those skills.',
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "CIA course in Kuwait from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Kuwait",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Kuwait",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Kuwait',
            },
        ],
    },
};

export default ciaKuwait;
