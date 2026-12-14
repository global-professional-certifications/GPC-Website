import type { LocationPageContent } from '../types';

/*
 * CIA course in Saudi Arabia.
 *
 * Facts checked 2026-12-03 against:
 *  - theiia.org: CIA page (eligibility, exam lengths, 3-year programme, 180-day
 *    registration, languages incl. Arabic 2019 syllabus until 27 Dec 2026 and
 *    2025 syllabus from 28 Dec 2026), cia2025 syllabus, pricing page (current
 *    USD fees, USD 75 Pearson VUE reschedule fee, "applicable taxes may be
 *    collected in accordance with local laws"), 2027 pricing page, scoring page
 *    and certification FAQ (600 passing score, 30-day retake wait, results
 *    within three weeks).
 *  - pearsonvue.com/iia (IIA exams delivered only at Pearson VUE test centres).
 *  - CMA announcement CMA_N_3264 (CGR Articles 73–75 mandatory from
 *    01/01/2024) and OECD Corporate Governance Factbook 2025, Saudi Arabia
 *    (those articles = internal audit unit, internal audit plan, internal audit
 *    report).
 *  - SAMA Rulebook, Key Principles of Governance in Financial Institutions /
 *    internal audit sections (unit accountable to board and audit committee;
 *    independent external quality evaluation at least every five years).
 *  - Unified Regulation for Internal Audit Units in Government Agencies and
 *    Public Institutions (Council of Ministers Resolution 129, 1428H) and the
 *    General Court of Audit; Gulf News on the Financial Control Law (2026).
 *  - Arab News (14 May 2026: IIA's first regional HQ outside the US, Riyadh;
 *    Saudi Authority of Internal Auditors chaired by the GCA President) and
 *    Riyadh Daily (14 Jul 2025: SAIA won the bid for the 2027 IIA International
 *    Conference). Saudipedia on SAIA membership including IIA membership.
 *  - ZATCA Wave 25 e-invoicing news (SAR 187,500 threshold, integration by
 *    1 Feb 2027) and ZATCA VAT page (15% standard rate).
 *  - Friday–Saturday weekend: Royal Order of June 2013 (Crowell client alert).
 *  - Hays Saudi Arabia Salary Guide 2026 (figures as of Q4 2025).
 * GPC claims (IIA India Authorized Learning Partner, Gleim, 1,000+ MCQs,
 * weekend live classes with recordings, Arpit Garg CA CIA CISA, 1,500+
 * professionals, 6+ years, learners in Bahrain and Abu Dhabi) come from
 * content already published on this site. No GPC office in Saudi Arabia is
 * claimed, and no Saudi learner is named.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const HAYS_KSA_2026 = 'https://www.hays.ae/documents/d/hays-salary-guide-ae/hays-saudi-arabia-salary-guide-2026';

const ciaSaudiArabia: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-saudi-arabia',
    course: 'cia',
    country: 'Saudi Arabia',
    countryCode: 'sa',

    seo: {
        title: 'CIA Course in Saudi Arabia | CIA Training, Fees in SAR | GPC',
        description: 'CIA course in Saudi Arabia for auditors working under CMA, SAMA and government audit rules: live online CIA training, Gleim 2025 content, IIA fees in SAR and exam guidance.',
        keywords: [
            'CIA course in Saudi Arabia',
            'CIA training in Saudi Arabia',
            'CIA certification course Saudi Arabia',
            'CIA exam preparation Saudi Arabia',
            'CIA training institute in Saudi Arabia',
            'CIA certification fees in Saudi Arabia',
            'Best CIA training provider in Saudi Arabia',
            'CIA course fees in Saudi Arabia',
            'CIA online training in Saudi Arabia',
            'CIA certification cost in Saudi Arabia',
            'Online CIA course Saudi Arabia',
        ],
    },

    hero: {
        h1: '*CIA Course in Saudi Arabia* for Auditors Facing Tougher Oversight',
        intro: 'Listed companies now must run an internal audit unit under CMA rules, and banks and ministries face their own strict audit mandates. Our CIA course in Saudi Arabia pairs live online classes with a CA, CIA, CISA mentor and Gleim content on the 2025 syllabus, so you can prepare around a busy Sunday to Thursday week and sit each part at a Pearson VUE centre.',
        cta: 'Speak to a CIA Advisor',
    },

    whatIs: {
        heading: 'Overview of the *CIA certification*',
        paragraph: 'The CIA, awarded by The IIA, is the global certification built for internal auditors, earned by passing three exams on fundamentals, engagements and audit leadership.',
    },

    fit: {
        heading: 'Is the *CIA* Right for You in the Saudi Arabia?',
        intro: 'CIA training in Saudi Arabia pays back fastest when your job already sits inside one of the Kingdom’s audit mandates. You are a strong candidate if:',
        bullets: [
            'You work at a company listed on the Saudi Exchange, where the CMA turned the internal audit unit, the internal audit plan and the internal audit report from guidance into requirements on 1 January 2024.',
            'You are in a bank or finance company covered by SAMA’s governance principles, which make internal audit answerable to the board and audit committee and require an independent external quality evaluation at least every five years.',
            'You serve a ministry, university or public institution whose internal audit unit runs under the unified government regulation, with the General Court of Audit as the supreme audit institution.',
            'You are a finance or tax professional increasingly asked to test controls, for example as ZATCA’s e-invoicing rollout reaches smaller VAT payers (Wave 25 must integrate by 1 February 2027).',
            'You audit for a Big 4 or mid-tier firm in Riyadh, Jeddah or Al Khobar and want a credential that supports a move into an in-house audit team.',
            'You hold SOCPA, ACCA or a CA qualification and want proof of internal audit expertise, not only accounting.',
            'Hold off if you are a fresh graduate with no audit exposure: the IAP is the gentler first step, and holding it later waives CIA Part 1.',
        ],
        cta: 'See If I Qualify for the CIA',
    },

    eligibility: {
        heading: 'Requirements for *CIA Eligibility* in Saudi Arabia',
        intro: 'Saudi applicants follow The IIA’s worldwide rules: your degree sets the experience you need, and some professional credentials shorten the path.',
        table: {
            columns: ['Your background', 'Experience needed', 'Exams you take'],
            rows: [
                ["Master's degree", '1 year in internal audit or a related field', 'All three parts'],
                ["Bachelor's degree", '2 years in internal audit or a related field', 'All three parts'],
                ['Active IAP holder', '5 years (2 within the last 3), or 1–2 years with a degree', 'Parts 2 and 3 only (Part 1 waived)'],
                ['Student, or no degree', 'Pass the IAP within 2 years of applying', 'IAP first, then the CIA'],
                ['Qualified ACCA member', 'Education and experience both waived', 'All three parts'],
                ['US CPA licence holder', 'Education waived, experience still needed', 'All three parts'],
                ['Qualified CPA/CA or active CISA', 'Challenge Exam criteria apply', 'One CIA Challenge Exam'],
            ],
        },
        note: 'Experience in risk, compliance, quality assurance, external audit or internal control can count as related work. You may start sitting exams before your experience is complete, and you will need proof of education plus valid photo ID.',
    },

    whyNotGeneric: {
        heading: 'Any Generic Audit Course Vs *CIA Course*',
        paragraphs: [
            'Until 2024, the internal audit articles of the CMA’s Corporate Governance Regulations were guidance. They are now mandatory, so audit committees of listed companies have to show a working unit, an approved plan and a formal report. That raises the question every committee asks: who on the team is trained to IIA standards?',
            'Banks face a sharper test. SAMA expects an independent external evaluation of the internal audit function at least once every five years, and those reviews measure the function against the Global Internal Audit Standards. The CIA is examined on exactly those standards, while an attendance certificate is not examined at all.',
            'The profession itself is gathering in Riyadh. The IIA signed an agreement in May 2026 to open its first regional headquarters outside the US there, and the Saudi Authority of Internal Auditors won the bid to host the 2027 IIA International Conference. The credential employers already recognise is The IIA’s own.',
        ],
    },

    accreditation: {
        heading: 'Our Link to *The IIA* and Gleim',
        paragraph: 'GPC is an IIA India Authorized Learning Partner, and every CIA batch is taught from Gleim CIA Review mapped to the 2025 syllabus. Saudi learners get exam-accurate content, 1,000+ practice MCQs and a mentor who ties each domain back to real audit situations, such as an audit committee report or a recurring control failure, instead of generic textbook cases.',
        whyItMatters: 'Why it matters: content mapped to the live exam blueprint means none of your evenings go on topics The IIA no longer tests. Ask any CIA training institute in Saudi Arabia which syllabus version its material follows and whether it is tied to The IIA; the answer tells you whether your study time is protected.',
    },

    syllabus: {
        heading: 'Inside the Latest *CIA Syllabus*',
        intro: 'The English exam has followed the syllabus aligned to the Global Internal Audit Standards since 2025, and the Arabic exam switches to it on 28 December 2026. A CIA certification course Saudi Arabia candidates enrol in should therefore teach this version. Percentages show each domain’s share of its exam:',
        parts: [
            {
                title: 'Part 1: Internal Audit Fundamentals',
                bullets: [
                    'Foundations of Internal Auditing (35%): purpose, mandate and the standards framework',
                    'Ethics and Professionalism (20%): integrity, objectivity and due professional care',
                    'Governance, Risk Management and Control (30%): how boards, risk owners and controls fit together',
                    'Fraud Risks (15%): red flags, fraud controls and the auditor’s role',
                ],
            },
            {
                title: 'Part 2: Internal Audit Engagement',
                bullets: [
                    'Engagement Planning (50%): objectives, scope, risk assessment and the work programme',
                    'Information Gathering, Analysis and Evaluation (40%): evidence, sampling and analytics',
                    'Engagement Supervision and Communication (10%): review, findings and reporting',
                ],
            },
            {
                title: 'Part 3: Internal Audit Function',
                bullets: [
                    'Internal Audit Operations (25%): running and resourcing the audit activity',
                    'Internal Audit Plan (15%): building a risk-based plan with the board',
                    'Quality of the Internal Audit Function (15%): quality assurance and improvement',
                    'Engagement Results and Monitoring (45%): conclusions, recommendations and follow-up',
                ],
            },
        ],
        cta: 'Reserve My Seat in the Next Batch',
        sources: [
            { label: 'The IIA, CIA exam syllabus (2025)', url: 'https://www.theiia.org/cia2025' },
            { label: 'The IIA, CIA certification (languages)', url: 'https://www.theiia.org/en/certifications/cia/' },
        ],
    },

    preparation: {
        heading: 'A Six-Step Plan for *CIA Exam Preparation* Saudi Arabia Professionals Can Keep',
        intro: 'Most people who stall do so because work takes over, not because the content is too hard. This approach to CIA exam preparation Saudi Arabia candidates can follow is built around that reality:',
        points: [
            { title: 'Fit study to a Sunday–Thursday week', text: 'The Saudi weekend is Friday and Saturday. Our online CIA course Saudi Arabia learners join runs live at weekends with every session recorded, so ask your advisor how the batch timing falls for you and use weekday evenings for short MCQ sets.' },
            { title: 'Settle the language question first', text: 'Arabic papers use the 2019 syllabus only until 27 December 2026 and the 2025 syllabus from 28 December 2026. Pick English or Arabic before you buy books, so your material matches the paper you will sit.' },
            { title: 'Register, then lock in a date', text: 'Once you register for a part you have 180 days to sit it. Book the Pearson VUE slot straight away and count backwards to set weekly targets.' },
            { title: 'Avoid your busiest quarter', text: 'Map your own peaks, such as year-end close, Zakat and VAT filings or audit committee cycles, and schedule exam dates away from them.' },
            { title: 'Rehearse under exam timing', text: 'Answer Gleim questions against the clock: 125 in 150 minutes for Part 1, 100 in 120 minutes for Parts 2 and 3. Treat every wrong answer as a note to revisit.' },
            { title: 'Anchor topics in local cases', text: 'Link each domain to something real: a CMA-required internal audit report, a SAMA quality evaluation or an e-invoicing control gap. Scenario questions get easier when you have seen the situation.' },
        ],
        cta: 'Build My Study Plan with an Advisor',
    },

    salary: {
        heading: 'Internal Audit and Finance *Salaries* in Saudi Arabia',
        intro: 'The Hays Saudi Arabia Salary Guide 2026 lists monthly packages for the roles most CIA candidates hold today and the leadership roles the certification points towards:',
        table: {
            columns: ['Role', 'Hays sector table', 'Monthly range (SAR)', 'Most common (SAR)'],
            rows: [
                ['Accountant', 'Accountancy & finance', '10,000 – 20,000', '15,000'],
                ['Senior Accountant', 'Accountancy & finance', '20,000 – 28,000', '25,000'],
                ['Finance Manager', 'Accountancy & finance', '25,000 – 40,000', '30,000'],
                ['Audit Manager', 'Accountancy & finance', '30,000 – 45,000', '40,000'],
                ['Financial Controller', 'Accountancy & finance', '35,000 – 50,000', '40,000'],
                ['Head of Internal Audit', 'Accountancy & finance', '50,000 – 75,000', '60,000'],
                ['Head of Risk', 'Banking & financial services', '55,000 – 80,000', '65,000'],
                ['Head of Compliance', 'Banking & financial services', '55,000 – 85,000', '75,000'],
            ],
        },
        note: 'Figures are the total fixed monthly salary package in SAR as of Q4 2025, so variable bonuses are not included. Hays does not list a junior internal auditor role or a separate CIA premium; treat the certification as support for moving up the table, not a guaranteed raise.',
        sources: [{ label: 'Hays, Saudi Arabia Salary Guide 2026', url: HAYS_KSA_2026 }],
    },

    examStructure: {
        heading: 'How the *CIA Exams* Are Set Up',
        intro: 'Each part is a computer-based multiple-choice exam. Take them in whatever order suits your experience.',
        table: {
            columns: ['Exam', 'Number of questions', 'Time allowed', 'Score to pass'],
            rows: [
                ['Part 1: Internal Audit Fundamentals', '125', '150 minutes', '600 (scale of 250–750)'],
                ['Part 2: Internal Audit Engagement', '100', '120 minutes', '600 (scale of 250–750)'],
                ['Part 3: Internal Audit Function', '100', '120 minutes', '600 (scale of 250–750)'],
            ],
        },
        notes: [
            'The programme gives you 3 years from acceptance to pass every part; each part registration lasts 180 days.',
            'Results come within three weeks. If a part does not go your way, you can retake it after a 30-day wait.',
            'IIA exams are delivered only at Pearson VUE test centres, not online. Pearson VUE has authorised centres in Riyadh; use its test-centre locator to confirm which Saudi centres currently offer IIA exams, including in Jeddah and the Eastern Province.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'The IIA, scoring', url: 'https://www.theiia.org/en/certifications/scoring/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'What the *CIA Certification Cost* in Saudi Arabia Adds Up To',
        intro: 'The IIA bills Saudi candidates in US dollars. Because the riyal is pegged at 3.75 to the dollar, the CIA certification fees in Saudi Arabia convert predictably:',
        table: {
            columns: ['Item', 'IIA member', 'Non-member'],
            rows: [
                ['Programme application', 'USD 120 (≈ SAR 450)', 'USD 240 (≈ SAR 900)'],
                ['Part 1 exam', 'USD 310 (≈ SAR 1,163)', 'USD 445 (≈ SAR 1,669)'],
                ['Part 2 exam', 'USD 280 (≈ SAR 1,050)', 'USD 415 (≈ SAR 1,556)'],
                ['Part 3 exam', 'USD 280 (≈ SAR 1,050)', 'USD 415 (≈ SAR 1,556)'],
                ['All IIA fees, exam route', 'USD 990 (≈ SAR 3,713)', 'USD 1,515 (≈ SAR 5,681)'],
                ['Rescheduling or cancelling (paid to Pearson VUE)', 'USD 75 (≈ SAR 281)', 'USD 75 (≈ SAR 281)'],
                ['GPC CIA course fees in Saudi Arabia', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: members pay USD 145 to apply and USD 355, 325 and 325 per part; non-members pay USD 195 to apply and USD 475, 435 and 435. Check which list applies on the day you register.',
            'The IIA states that applicable taxes may be collected under local law. Saudi VAT is 15%, so confirm the final amount at checkout.',
            'Membership of the Saudi Authority of Internal Auditors includes IIA membership and unlocks the member prices above; weigh the membership fee against the savings.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'ZATCA, about VAT', url: 'https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/About-Vat.aspx' },
        ],
    },

    comparison: {
        heading: 'CIA, CISA or IAP: The Right Fit for *Saudi Professionals*',
        intro: 'Each credential answers a different question about where your career is going.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it proves', 'You can audit governance, risk and controls across an organisation', 'You can audit IT systems, controls and security', 'You understand internal audit basics'],
                ['Exam load', 'Three parts, or one Challenge Exam', 'One exam', 'One exam'],
                ['Experience', '1–2 years, depending on your degree', '5 years in IS audit, control or security (some waivers)', 'None'],
                ['Typical Saudi employer', 'Listed companies, SAMA-regulated banks, government audit units', 'Banks, fintechs and digital transformation programmes', 'Graduate and trainee audit programmes'],
                ['Where it leads', 'Audit manager, head of internal audit, CAE', 'IT audit lead, technology risk manager', 'The CIA, with Part 1 waived'],
            ],
        },
        verdict: 'Choose the CIA if you want to run or lead an internal audit unit. Choose the CISA if most of your audits involve systems, data and cyber controls; many senior auditors in Saudi banks end up holding both. Choose the IAP if you are just starting, because it shortens the CIA later.',
    },

    whyGpc: {
        heading: 'What You Get with *Global Professional Certifications*',
        points: [
            { title: 'A mentor who holds the CIA', text: 'Classes are led by Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years.' },
            { title: 'Gleim content and 1,000+ MCQs', text: 'Study material and practice questions mapped to the 2025 syllabus are included, so you do not have to source them separately.' },
            { title: 'Live online, with recordings', text: 'Our CIA online training in Saudi Arabia runs as weekend live classes, and every session is recorded for weeks when work runs late.' },
            { title: 'Standards tied to real work', text: 'Topics are taught through engagement planning, control testing and audit committee reporting, not just definitions.' },
            { title: 'Honest numbers up front', text: 'We separate IIA fees from our programme fee and walk you through eligibility and Pearson VUE booking before you commit.' },
            { title: 'Peers across the Gulf', text: 'Auditors from Bahrain and Abu Dhabi have prepared with us, so you learn alongside people facing similar regulatory pressure.' },
        ],
    },

    enquiry: {
        heading: 'Ask Us About *CIA Training* in Saudi Arabia',
        paragraph: 'Share your role and qualifications, and an advisor will reply with the next batch dates, the programme fee and a realistic timeline for CIA training in Saudi Arabia.',
    },

    testimonials: {
        heading: 'Hear from Our *CIA Candidates*',
        paragraph: 'Working auditors from India, the Gulf and beyond on how they prepared.',
    },

    finalCta: {
        heading: 'Take the First Step Towards *Your CIA*',
        paragraph: 'Ask for the batch dates, programme fee and a study timeline that fits your Saudi working week. One short call tells you whether to start with the CIA or the IAP first.',
        cta: 'Request My CIA Plan',
    },

    faqs: [
        {
            question: 'What is the total CIA certification cost in Saudi Arabia?',
            answer: 'Paying The IIA directly, a non-member spends about USD 1,515 (≈ SAR 5,681) on the application and three exams, and an IIA member about USD 990 (≈ SAR 3,713). Add your training fee, and any VAT charged at checkout, to get your full CIA certification cost in Saudi Arabia.',
        },
        {
            question: 'Do the CIA certification fees in Saudi Arabia include VAT?',
            answer: "The IIA lists its prices in US dollars and says applicable taxes may be collected under local law. With Saudi VAT at 15%, check the final total at checkout. Note too that the CIA certification fees in Saudi Arabia rise under The IIA's 2027 price list.",
        },
        {
            question: 'How much are the CIA course fees in Saudi Arabia at GPC?',
            answer: 'It depends on the batch and whether you need all three parts. Send us an enquiry and an advisor will send the current CIA course fees in Saudi Arabia along with what is included: live classes, recordings, Gleim material and mentor support.',
        },
        {
            question: 'Can I take the CIA exam in Arabic?',
            answer: 'Yes. The Arabic exam uses the 2019 syllabus until 27 December 2026 and the 2025 syllabus from 28 December 2026. Anyone booking an Arabic paper from now on should prepare with 2025-syllabus material.',
        },
        {
            question: 'Can I sit the CIA exam from home in Saudi Arabia?',
            answer: 'No. You can study through CIA online training in Saudi Arabia, but The IIA delivers its exams only at Pearson VUE test centres. Use the Pearson VUE locator to find a centre offering IIA exams in Riyadh or another Saudi city.',
        },
        {
            question: 'Is the CIA recognised by Saudi employers and government entities?',
            answer: 'It is issued by The IIA, whose Saudi affiliate is the Saudi Authority of Internal Auditors. Listed companies, banks and government bodies all need internal audit units, and The IIA’s Global Internal Audit Standards are the benchmark for that work, so the CIA maps directly onto what those employers need.',
        },
        {
            question: 'Should a bank auditor in Saudi Arabia choose the CIA or the CISA?',
            answer: 'If your work covers credit, operations, compliance and governance, the CIA fits better. If you mainly audit core banking systems, cyber security and IT controls, the CISA does. Many auditors take the CIA first and add the CISA later.',
        },
        {
            question: 'How does an online CIA course Saudi Arabia professionals take fit the Friday–Saturday weekend?',
            answer: 'Our live classes run at weekends and every session is recorded, so anything that clashes with a working day can be watched later. An advisor will show you how the timings of the online CIA course Saudi Arabia batch line up with your week before you enrol.',
        },
        {
            question: 'How do I choose the best CIA training provider in Saudi Arabia?',
            answer: "Whether you compare an online programme or a classroom CIA training institute in Saudi Arabia, check five points: an IIA link, a CIA certification course Saudi Arabia learners can trust to follow the 2025 syllabus, who teaches the live classes, support between sessions, and clear separation of IIA fees from the provider's fee. Those answers matter more than any claim to be the best CIA training provider in Saudi Arabia.",
        },
        {
            question: 'Is the CIA worth it for a career in Saudi Arabia?',
            answer: 'If you plan to stay in internal audit, it usually is. The CMA now requires listed companies to run internal audit units, and the Hays Saudi Arabia Salary Guide 2026 puts Head of Internal Audit packages at SAR 50,000–75,000 a month. A CIA course in Saudi Arabia is the most direct route towards that role.',
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "CIA course in Saudi Arabia from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Saudi Arabia",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Saudi Arabia",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Riyadh',
            },
        ],
    },
};

export default ciaSaudiArabia;
