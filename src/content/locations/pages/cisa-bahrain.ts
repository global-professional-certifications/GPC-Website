import type { LocationPageContent } from '../types';

/*
 * CISA course in Bahrain.
 *
 * Facts checked 2026-12-04 against:
 *  - ISACA facts as verified for cisa-uae.ts on 2026-12-03: CISA page (US$575
 *    member / US$760 non-member exam fee, PSI test centres or remote
 *    proctoring, languages, 6-month eligibility), exam content outline (5
 *    domains, weightings), "How to get CISA certified" (5 years' experience in
 *    the 10 years before applying, US$50 application fee, waivers up to 3
 *    years), "Maintain your CISA" (US$45 / US$85), membership (US$145 plus
 *    chapter dues), 2026 Candidate Guide (150 questions, 4 hours, 450 on a
 *    200-800 scale, retake waits, 48-hour reschedule rule, US$75 extension),
 *    CPE policy changes for 2027.
 *  - CBB Rulebook Volume 1, OM-5.5 Cyber Security Risk Management (board-level
 *    cyber security risk management policy; penetration testing of systems,
 *    applications and network devices at least twice a year, OM-5.5.22).
 *  - CBB Rulebook Volume 1, HC module (internal audit staff adhering to IIA
 *    standards, audit committee oversight), as checked for cia-bahrain.ts.
 *  - Personal Data Protection Law, Law No. 30 of 2018, in force 1 Aug 2019,
 *    with the Personal Data Protection Authority (DLA Piper, Clyde & Co).
 *  - National Cyber Security Center leads the national cyber strategy with
 *    critical national infrastructure as a core priority (business.bahrain.bh).
 *  - ISACA Bahrain Chapter: founded December 2009; 2023 ISACA Outstanding
 *    Chapter Achievement Award (engage.isaca.org/bahrainchapter). University of
 *    Technology Bahrain launched Bahrain's first ISACA student chapter.
 *  - Bahrain VAT 10%; dinar pegged at BHD 0.376 per USD; Friday-Saturday
 *    weekend (as checked for cia-bahrain.ts).
 *  - Salary: Cooper Fitch UAE Salary Guide 2025 rows (as used for cisa-uae.ts)
 *    converted at BHD = AED x (0.376 / 3.6725). No recruiter guide with
 *    Bahrain IT audit tables found; Robert Walters' Middle East Salary Survey
 *    2026 states Bahrain ranges are closely comparable to the UAE's.
 * Not claimed (could not verify): a PSI test centre address in Bahrain, a
 * 2025 Bahrain cybersecurity law, Tamkeen funding for CISA, chapter dues.
 * GPC claims (ISACA ATO, weekend live classes, LMS,
 * Arpit Garg CA CIA CISA, 1,500+ professionals, 2-3 months typical study time)
 * come from content already published on this site. No Bahrain office or
 * classroom is claimed.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';
const RW_2026 = 'https://www.robertwalters.ae/content/dam/robert-walters-redesign/country/middle-east/files/reports---e-guides-2026/Robert%20Walters%20Middle%20East%20Salary%20Survey%202026.pdf';

const cisaBahrain: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-bahrain',
    course: 'cisa',
    country: 'Bahrain',
    countryCode: 'bh',

    seo: {
        title: 'CISA Course in Bahrain | CISA Training, Fees in BHD & Exam Prep | GPC',
        description: 'CISA course in Bahrain from an ISACA Accredited Training Organization: live weekend classes online, ISACA fees in BHD, CBB cyber context, eligibility, IT audit salaries and exam tips.',
        keywords: [
            'CISA course in Bahrain',
            'CISA training in Bahrain',
            'CISA certification course Bahrain',
            'CISA exam preparation Bahrain',
            'CISA training institute in Bahrain',
            'CISA certification fees in Bahrain',
            'Best CISA training provider in Bahrain',
            'CISA course fees in Bahrain',
            'CISA online training in Bahrain',
            'CISA certification cost in Bahrain',
            'Online CISA course Bahrain',
        ],
    },

    hero: {
        h1: 'Weekend *CISA Course in Bahrain* for Bank and Fintech Auditors',
        intro: "Twice-yearly penetration tests, board cyber reports and data protection reviews keep Bahrain's IT auditors busy. Our CISA course in Bahrain is built around that load: live weekend classes online with a CA, CIA, CISA mentor, all five ISACA domains, LMS recordings for audit-heavy weeks, and help choosing between a PSI test centre or remote proctoring.",
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: '*CISA certification*: What to know',
        paragraph: 'ISACA awards the Certified Information Systems Auditor (CISA) to professionals who pass one exam and prove experience auditing, controlling and securing information systems.',
    },

    fit: {
        heading: 'Who Gets the Most from the *CISA* in Bahrain',
        intro: 'CISA training in Bahrain pays off quickest when your work already touches technology risk. You are a strong candidate if:',
        bullets: [
            "You audit IT at a CBB-licensed bank, where the rulebook's cyber security risk management section asks the board for a cyber policy and penetration tests of systems, applications and network devices at least twice a year.",
            'You work in a fintech, payment or crypto-asset firm licensed by the CBB and keep being asked to evidence access, change and vendor controls to auditors and the regulator.',
            'You are a technology risk or IT audit consultant in Manama and want the credential clients expect to see on assurance proposals.',
            'You handle privacy or data governance, and Law No. 30 of 2018 on personal data protection has made data flows, retention and processor contracts part of your audit scope.',
            'You support a government or critical-infrastructure entity, an area the National Cyber Security Center treats as a national priority.',
            'You already hold the CIA, ACCA or a CA qualification and want to own the system walkthroughs that keep landing on your desk.',
            'It is probably too early if you have no audit, control or security experience at all. You can pass the exam first, but certification needs five years of relevant work, so check your route with an advisor.',
        ],
        cta: 'See If the CISA Suits My Role',
    },

    eligibility: {
        heading: 'What Bahrain Candidates Need for *CISA Eligibility*',
        intro: 'There are no Bahrain-specific entry rules. Anyone may sit the exam; certification follows ISACA\'s worldwide experience, ethics and CPE requirements.',
        table: {
            columns: ['Where you are now', 'ISACA requirement', 'Practical next step'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience gained within the 10 years before you apply', 'Pass the exam and apply straight away'],
                ['IT auditor or security analyst with 2–4 years', 'Up to 3 years may be covered by ISACA waivers', 'Sit the exam now; confirm your waivers with ISACA'],
                ['Graduate with little relevant experience', 'Apply within 5 years of passing, once experience is complete', 'Exam first; ISACA members can hold the CISA Associate meanwhile'],
                ['Internal or external auditor moving into IT audit', 'Same 5-year rule; ISACA judges how much general audit work counts', 'Exam, then document the IS-related parts of your audits'],
                ['Every applicant', 'Pass the exam, apply within 5 years and pay USD 50', 'Accept the Code of Professional Ethics and CPE policy'],
            ],
        },
        note: 'ISACA assesses waiver claims against your documents, so confirm before relying on one. Once certified, you report at least 20 CPE hours a year and 120 per three-year cycle, and pay an annual maintenance fee.',
    },

    whyNotGeneric: {
        heading: 'Why Bahrain Employers Look for the *CISA*, Not a Generic Course Certificate',
        paragraphs: [
            "The Central Bank of Bahrain does not stop at asking whether a bank has security tools. Its rulebook expects a board-approved cyber security risk management policy and penetration testing at least twice a year, and audit committees want someone independent to judge whether those controls and tests actually work. That judgement is what the CISA examines.",
            'A vendor certificate proves you can configure one product, and a workshop proves you attended. The CISA tests risk-based audit planning, evidence, governance, resilience and reporting in a four-hour proctored exam, then asks for five years of verified experience before you can use the title.',
            'Data protection adds another layer. Since August 2019, Law No. 30 of 2018 has set rules on processing personal data, supervised by the Personal Data Protection Authority, and privacy programmes and data governance are now part of CISA Domain 2.',
            'The credential also moves with you. The CISA is accredited under ISO/IEC 17024, so it carries the same weight in Riyadh, Dubai or a group head office abroad as it does in Manama.',
        ],
    },

    accreditation: {
        heading: 'GPC and *ISACA*: Our Accreditation',
        paragraph: 'GPC is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA\'s standards. Bahrain learners join our live online weekend batches and get recorded sessions, PPT notes and practice MCQs on our LMS.',
        whyItMatters: 'Why it matters: an accredited provider is expected to teach to ISACA\'s current content outline rather than recycled notes. Before you pay any CISA training institute in Bahrain, ask two things: is it an ISACA ATO, and does it teach the August 2024 outline? The answers decide whether your evenings go on what is actually tested.',
    },

    syllabus: {
        heading: 'CISA *Exam Domains* and How Much Each Counts',
        intro: 'ISACA\'s current exam content outline took effect in August 2024, and any CISA certification course Bahrain candidates enrol in should teach it. The percentages show each domain\'s share of the exam:',
        parts: [
            {
                title: 'Domain 1: Information Systems Auditing Process (18%)',
                bullets: [
                    'IS audit standards, guidelines and codes of ethics',
                    'Risk-based audit planning and types of controls',
                    'Audit testing, sampling and evidence collection',
                    'Audit data analytics, reporting and quality assurance',
                ],
            },
            {
                title: 'Domain 2: Governance and Management of IT (18%)',
                bullets: [
                    'Laws, regulations and industry standards',
                    'IT governance, strategy, policies and enterprise risk management',
                    'Privacy programmes, data governance and classification',
                    'IT vendor management and performance monitoring',
                ],
            },
            {
                title: 'Domain 3: Information Systems Acquisition, Development and Implementation (12%)',
                bullets: [
                    'Project governance, business cases and feasibility',
                    'System development methodologies and control design',
                    'Readiness testing, configuration and release management',
                    'System migration, data conversion and post-implementation review',
                ],
            },
            {
                title: 'Domain 4: Information Systems Operations and Business Resilience (26%)',
                bullets: [
                    'IT asset, change, configuration and patch management',
                    'Shadow IT, end-user computing and log management',
                    'Problem and incident management, service levels and databases',
                    'Business impact analysis, backup, continuity and disaster recovery',
                ],
            },
            {
                title: 'Domain 5: Protection of Information Assets (26%)',
                bullets: [
                    'Security frameworks, identity and access management',
                    'Network, endpoint, cloud and mobile security',
                    'Data loss prevention, encryption and public key infrastructure',
                    'Security testing, monitoring, incident response and forensics',
                ],
            },
        ],
        cta: 'Join the Next CISA Batch',
        sources: [{ label: 'ISACA, CISA exam content outline', url: 'https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline' }],
    },

    preparation: {
        heading: 'Six Rules for *CISA Exam Preparation* Bahrain Professionals Can Keep',
        intro: 'Realistic CISA exam preparation Bahrain auditors can sustain has to survive penetration-test cycles, quarter-ends and CBB visits. These six habits help:',
        points: [
            { title: 'Book the date before you study', text: 'Registration gives you six months to sit the exam. Choose a date away from your June and December testing peaks, then count backwards to set weekly targets.' },
            { title: 'Spend time where the marks are', text: 'Domains 4 and 5 carry 26% each. Finance and internal audit people should invest in operations, resilience and security; security engineers should invest in the audit process.' },
            { title: 'Make the Friday–Saturday weekend count', text: 'Our online CISA course Bahrain learners join runs live at weekends with every session recorded; ask how timings fall in Bahrain time and keep weekday evenings for short MCQ sets.' },
            { title: 'Answer as the auditor', text: 'Each question has one best answer, usually the one an independent auditor would give about risk and evidence, not the most technical fix. Practise choosing it.' },
            { title: 'Use the cases you already know', text: 'Link domains to your own work: a penetration test report to the board, a PDPL data-flow review or a core banking upgrade. Scenario questions become far easier to reason through.' },
            { title: 'Sit full mocks under exam rules', text: 'Practise 150 questions in four hours. For remote proctoring, run ISACA\'s device check early, because a bank laptop may need IT approval to install the software.' },
        ],
        cta: 'Map Out My CISA Study Plan',
    },

    salary: {
        heading: 'IT Audit and Cyber *Pay Benchmarks* for Bahrain',
        intro: 'No recruiter publishes separate Bahrain tables for IT audit. Robert Walters reports Bahrain pay as closely comparable to the UAE, so here are Cooper Fitch\'s UAE monthly ranges, converted to dinars:',
        table: {
            columns: ['Role', 'Employer type', 'Survey range (AED/month)', 'Approx. BHD/month'],
            rows: [
                ['Consultant, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '15,000 – 19,000', '1,540 – 1,950'],
                ['Senior Consultant, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '19,000 – 26,000', '1,950 – 2,660'],
                ['Manager, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '33,000 – 39,000', '3,380 – 3,990'],
                ['Senior Manager, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '44,000 – 51,000', '4,500 – 5,220'],
                ['Operational Risk Manager', 'Banking and financial services', '38,000 – 46,000', '3,890 – 4,710'],
                ['Internal Audit Manager', 'Large local groups and multinationals', '31,000 – 41,000', '3,170 – 4,200'],
                ['Cyber Security Manager', 'Technology, in-house', '53,000 – 64,000', '5,430 – 6,550'],
                ['Chief Information Security Officer (CISO)', 'Technology, in-house', '88,000 – 99,000', '9,010 – 10,140'],
            ],
        },
        note: 'Ranges are basic salary plus fixed allowances, excluding bonuses, and describe the UAE market. Treat the BHD column as a regional benchmark, not a Bahrain quote. Neither guide isolates a CISA premium; the credential helps you compete for the next row rather than guaranteeing a raise.',
        sources: [
            { label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 },
            { label: 'Robert Walters, Middle East Salary Survey 2026', url: RW_2026 },
        ],
    },

    examStructure: {
        heading: 'The CISA Exam at a Glance: *Format and Pass Mark*',
        intro: 'There is one computer-based exam. Plan your preparation around these facts:',
        table: {
            columns: ['Feature', 'Details'],
            rows: [
                ['Questions', '150 multiple-choice, four options, one best answer'],
                ['Duration', '4 hours (240 minutes)'],
                ['Scoring', 'Scaled from 200 to 800; 450 or higher passes'],
                ['Delivery', 'PSI test centre or remote online proctoring'],
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese (no Arabic)'],
                ['Registration window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary pass status on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months; full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt you wait 30 days before the second try and 90 days before each of the third and fourth.',
            'Reschedule free of charge up to 48 hours before your appointment; inside that window you must sit the exam or lose the fee.',
            'Check PSI\'s scheduler for current test-centre availability in Bahrain before you register. If no convenient seat is free, remote proctoring from a quiet room at home is a full alternative.',
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: 'Adding Up the *CISA Certification Cost* in Bahrain',
        intro: 'ISACA has no Bahrain price list, so you pay its standard USD fees. Here are the CISA certification fees in Bahrain at the dinar\'s fixed peg of BHD 0.376 per dollar:',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ BHD 55) plus ISACA Bahrain Chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ BHD 216)', 'USD 760 (≈ BHD 286)'],
                ['Application processing fee (after you pass)', 'USD 50 (≈ BHD 19)', 'USD 50 (≈ BHD 19)'],
                ['Exam and application total', 'USD 625 (≈ BHD 235) plus membership', 'USD 810 (≈ BHD 305)'],
                ['Annual certification maintenance fee', 'USD 45 (≈ BHD 17)', 'USD 85 (≈ BHD 32)'],
                ['Six-month exam eligibility extension', 'USD 75 (≈ BHD 28)', 'USD 75 (≈ BHD 28)'],
                ['GPC CISA course fees in Bahrain', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. The ISACA Bahrain Chapter, active since 2009, sets its own dues, shown when you join; add them before deciding.',
            'Bahrain charges VAT at 10%, and taxes may be added to these fees at checkout. Exam registration fees are non-refundable.',
            'We found no announced change to CISA exam fees for 2027. From 1 January 2027, ISACA\'s CPE policy requires at least 90 of every 120 CPE hours to align with the exam domains.',
        ],
        sources: [
            { label: 'ISACA, CISA certification (exam fees)', url: ISACA_CISA },
            { label: 'ISACA, How to get CISA certified', url: 'https://www.isaca.org/credentialing/cisa/get-cisa-certified' },
            { label: 'ISACA, Maintain your CISA', url: 'https://www.isaca.org/credentialing/cisa/maintain-cisa-certification' },
            { label: 'ISACA, Professional membership', url: 'https://www.isaca.org/membership/join-now' },
            { label: 'ISACA Bahrain Chapter', url: 'https://engage.isaca.org/bahrainchapter/about/aboutchapter' },
        ],
    },

    comparison: {
        heading: 'CISA, CIA or IAP: The Right Credential for *Bahrain Auditors*',
        intro: 'The three overlap less than people think. Pick the one that matches the audits you want to lead.',
        table: {
            columns: ['', 'CISA', 'CIA', 'IAP'],
            rows: [
                ['Awarding body', 'ISACA', 'The IIA', 'The IIA'],
                ['What it covers', 'Audit, control and security of information systems', 'Internal audit across the whole organisation', 'Internal audit fundamentals'],
                ['Exams', '1 exam: 150 questions in 4 hours', '3 parts (or 1 Challenge Exam)', '1 exam (CIA Part 1)'],
                ['Experience', '5 years in IS audit, control or security (up to 3 waivable)', '1–2 years, depending on education', 'None'],
                ['Exam from home?', 'Yes, by remote proctoring', 'No, Pearson VUE test centres only', 'No, Pearson VUE test centres only'],
                ['Fit in Bahrain', 'CBB cyber reviews, fintech, payments and PDPL audits', 'Bank, Islamic bank and listed-company audit functions', 'Graduates starting in audit'],
            ],
        },
        verdict: 'If your findings are mostly about access, change, cyber and resilience, the CISA is your credential. If you want to run an entire internal audit function, start with the CIA; CISA holders can even reach it through the shorter Challenge Exam. New to audit? The IAP is the gentlest first step.',
    },

    whyGpc: {
        heading: 'What Bahrain Learners Get with *GPC*',
        points: [
            { title: 'An ISACA Accredited Training Organization', text: 'ISACA recognises GPC as an ATO, so our CISA teaching is expected to stay aligned with its standards.' },
            { title: 'Taught by a CISA holder', text: 'Arpit Garg (CA, CIA, CISA) leads the classes, with 6+ years of mentoring and 1,500+ professionals mentored.' },
            { title: 'Live online from Bahrain', text: 'Our CISA online training in Bahrain runs at weekends, and every session is recorded for weeks when testing cycles run late.' },
            { title: 'Frameworks you will meet at work', text: 'Domains are linked to COBIT, ISO 27001, NIST and real audit cases, not taught as isolated theory.' },
            { title: 'Help beyond the last class', text: 'Mock exam reviews and guidance on your ISACA experience application continue after the sessions end.' },
        ],
    },

    enquiry: {
        heading: 'Ask About the Next *CISA Batch* from Bahrain',
        paragraph: 'Share your role and years of experience, and we will send the next online batch dates, the programme fee and a study plan for your CISA training in Bahrain.',
    },

    testimonials: {
        heading: 'Hear from Our *CISA Learners*',
        paragraph: 'IT audit, risk and security professionals across the Gulf on how they prepared with GPC.',
    },

    finalCta: {
        heading: 'Plan Your *CISA* Around Bahrain Working Life',
        paragraph: 'Get the batch calendar, the programme fee and a study plan built around your Bahrain audit calendar. One short call is enough to know if the CISA is the right next step.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'What is the total CISA certification cost in Bahrain?',
            answer: "ISACA's exam and application fees come to USD 810 (≈ BHD 305) for non-members, or USD 625 (≈ BHD 235) for members plus membership and chapter dues. Training is separate, so add your provider's programme fee and any VAT to reach your full CISA certification cost in Bahrain.",
        },
        {
            question: 'Which CISA certification fees in Bahrain continue after I pass?',
            answer: 'You pay a one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members, plus 20 CPE hours a year. Confirm current CISA certification fees in Bahrain on isaca.org before registering.',
        },
        {
            question: 'What are the CISA course fees in Bahrain at GPC?',
            answer: 'It depends on the online weekend batch you join. Our advisors share the current CISA course fees in Bahrain and what is included; use the Get Started button to request them.',
        },
        {
            question: 'Can I take the CISA exam from home in Bahrain?',
            answer: 'Yes. ISACA offers the CISA by remote online proctoring as well as at PSI test centres. You can combine CISA online training in Bahrain with a remote exam, provided your device passes the compatibility check and your room meets the rules.',
        },
        {
            question: 'Is there an online CISA course Bahrain auditors can follow on weekends?',
            answer: 'Yes. Our online CISA course Bahrain learners join runs as live weekend classes with LMS recordings, which suits the Friday–Saturday weekend. Ask an advisor how the timings fall in Bahrain time.',
        },
        {
            question: 'Does the Central Bank of Bahrain require IT auditors to hold the CISA?',
            answer: 'The CBB rulebook does not name the CISA as mandatory. It does expect banks to manage cyber risk through a board-approved policy and penetration testing at least twice a year, and independent assurance over that work is exactly what the CISA trains you to give.',
        },
        {
            question: 'Is the CISA exam available in Arabic?',
            answer: 'No. ISACA currently offers the CISA in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most Bahrain candidates sit in English, so practise with English questions from the start.',
        },
        {
            question: 'How long does CISA preparation take alongside a full-time job?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of steady study. Good CISA exam preparation Bahrain candidates can rely on also includes checking experience waivers early, because you have five years after passing to apply.',
        },
        {
            question: 'CISA or CIA: which is better for a career in Bahrain?',
            answer: 'Choose the CISA if you audit systems, cyber controls and data protection, which matters in banks and fintechs. Choose the CIA for broader internal audit leadership. A CISA certification course Bahrain auditors take often complements a CIA they already hold.',
        },
        {
            question: 'How do I choose the best CISA training provider in Bahrain?',
            answer: "Whether you compare an online provider or a classroom CISA training institute in Bahrain, check five things: ISACA ATO status, teaching on the August 2024 outline, who leads the live classes, support between sessions, and a clear split between ISACA fees and the provider's fee. That checklist says more than any 'best CISA training provider in Bahrain' label.",
        },
    ],

    // Same schema as cisa-uae.ts (marketing brief), for Bahrain: online classes only (the
    // in-person Dubai cohort was dropped 2026-12-14). Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Bahrain from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Bahrain',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Bahrain',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Bahrain',
            },
        ],
    },

    // Visible copy is fixed by marketing; see types.ts.
    briefExceptions: {
        rules: ['accreditation.paragraph', 'whyGpc.points'],
        reason: "The in-person Dubai cohort was dropped (2026-12-14). Its wording was removed and the visible copy cannot be rewritten, so this text is shorter than the brief asks.",
    },
};

export default cisaBahrain;
