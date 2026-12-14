import type { LocationPageContent } from '../types';

/*
 * CISA course in Kuwait.
 *
 * Facts checked 2026-12-04 against:
 *  - isaca.org and the ISACA Certification Exam Candidate Guide (© 2026): the
 *    same global exam, fee, eligibility, waiver, retake and CPE facts as
 *    cisa-uae.ts (US$575 / US$760 exam, US$50 application, US$45 / US$85
 *    maintenance, US$145 membership, 150 questions in 4 hours, 450 on a
 *    200–800 scale, PSI centres or remote proctoring, no Arabic, August 2024
 *    content outline, 2027 CPE policy).
 *  - cbk.gov.kw: Cyber & Operational Resilience Framework (CORF) page and the
 *    Feb 2020 press release introducing the banking-sector Cyber Security
 *    Framework. RSM Kuwait CORF point of view (CORF issued 3 Dec 2025 as the
 *    evolution of the 2020 framework; covers local and foreign banks, exchange,
 *    finance and e-payment companies; annual independent assessment by a
 *    CBK-approved third party) and Baker Tilly Kuwait's CORF audit page (same
 *    annual requirement, separate from CBK's own supervisory assessments).
 *  - Clyde & Co (Dec 2026) and Kuwait Times on NCSC Decision No. 2 of 2026
 *    (5 Apr 2026): mandatory National Basic Cybersecurity Controls aligned to
 *    NIST CSF 2.0, for government agencies and designated private entities,
 *    18 months to comply.
 *  - Al Tamimi and DLA Piper on CITRA Resolution No. 26 of 2024 (Data Privacy
 *    Protection Regulation, replacing 42/2021; applies to CITRA-licensed
 *    service providers).
 *  - Country facts reused from cia-kuwait.ts: CMA internal audit rules, State
 *    Audit Bureau mandate, IIA Kuwait / Protiviti 2022 pulse survey (19% of
 *    respondents with no IT auditor), no VAT, Friday–Saturday weekend,
 *    USD/KWD ≈ 0.311.
 *  - Salaries: Paylab Kuwait (IT auditor; internal auditor, banking) and
 *    Payscale Kuwait (internal audit manager). Hays and Robert Walters publish
 *    no Kuwait IT audit figures. Paylab's IT security specialist page showed
 *    inconsistent ranges across snapshots, so it is not used.
 * Dropped: an ISACA Kuwait chapter (no official chapter page found) and PSI
 * test-centre locations in Kuwait (not verifiable; the page tells candidates to
 * check PSI's scheduler). GPC claims match cisa-uae.ts (online classes only) and
 * no GPC office in Kuwait is claimed.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';

const cisaKuwait: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-kuwait',
    course: 'cisa',
    country: 'Kuwait',
    countryCode: 'kw',

    seo: {
        title: 'CISA Course in Kuwait | CISA Training, Fees in KWD | GPC',
        description: 'CISA course in Kuwait from an ISACA Accredited Training Organization: live weekend classes, ISACA fees in KWD, eligibility, IT audit pay and exam tips for CORF and NCSC work.',
        keywords: [
            'CISA course in Kuwait',
            'CISA training in Kuwait',
            'CISA certification course Kuwait',
            'CISA exam preparation Kuwait',
            'CISA training institute in Kuwait',
            'CISA certification fees in Kuwait',
            'Best CISA training provider in Kuwait',
            'CISA course fees in Kuwait',
            'CISA online training in Kuwait',
            'CISA certification cost in Kuwait',
            'Online CISA course Kuwait',
        ],
    },

    hero: {
        h1: 'A *CISA Course in Kuwait* for Banks, Ministries and Auditors',
        intro: 'Annual CORF assessments for banks and the NCSC\'s new mandatory cyber controls for government mean Kuwait needs people who can audit technology, not just run it. Our CISA course in Kuwait gives you live weekend classes, all five ISACA domains taught by a CISA-qualified mentor, and the option to sit the exam from home through ISACA\'s remote proctoring.',
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: 'The *CISA* in One Paragraph',
        paragraph: 'The Certified Information Systems Auditor (CISA), awarded by ISACA, recognises professionals who audit, govern and secure information systems, combining one proctored exam with verified experience.',
    },

    fit: {
        heading: 'Who Should Take the *CISA Course* in Kuwait?',
        intro: 'CISA training in Kuwait is worth the effort when your work already touches technology risk. Look for yourself in this list:',
        bullets: [
            "You work at a bank, exchange company, finance company or e-payment firm, where the Central Bank of Kuwait's Cyber and Operational Resilience Framework (CORF) now brings a yearly independent assessment by a CBK-approved firm.",
            'You are at one of the audit or advisory firms that perform those CORF assessments and want the credential your engagement partner and the client both recognise.',
            "You support a ministry or public authority that must meet the National Cyber Security Center's mandatory Basic Cybersecurity Controls within 18 months of their April 2026 adoption.",
            'You sit in the internal audit unit of a listed company or state-owned entity and are the person everyone turns to when an engagement involves ERP access, change management or a system migration.',
            "You handle privacy or compliance at a telecom or internet provider covered by CITRA's Data Privacy Protection Regulation and want to test controls rather than only write policies.",
            'You are a security or infrastructure engineer ready to move from building controls to assessing them, or towards head of IT audit and CISO roles.',
            'Pause if you have no audit, control or security background yet. Passing the exam early is allowed, but the certificate needs five years of relevant work, so map your route with an advisor first.',
        ],
        cta: 'Check If the CISA Fits Me',
    },

    eligibility: {
        heading: 'Who Can Become *CISA Certified* in Kuwait',
        intro: 'There is no Kuwait-specific route. ISACA applies one global rule set covering the exam, experience, ethics and continuing education for everyone.',
        table: {
            columns: ['Where you are now', 'ISACA requirement', 'Practical next step'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience gained within the 10 years before applying', 'Sit the exam, then submit your CISA application'],
                ['2–4 years in IT audit, cyber or technology risk', 'Up to 3 years can be covered by ISACA waivers', 'Take the exam now and confirm which waivers apply to you'],
                ['Graduate or career-changer', 'Pass first, then build experience and apply within 5 years', 'Exam first; ISACA members can hold CISA Associate in the meantime'],
                ['Financial or internal auditor (CIA, ACCA, CPA)', 'Same 5-year rule; ISACA judges how much audit work is IS-related', 'Exam, then document your system-related audit work'],
                ['Every candidate', 'Pass, apply within 5 years and pay USD 50', 'Accept the Code of Professional Ethics and CPE policy'],
            ],
        },
        note: 'ISACA reviews every waiver against your documents, so check before you depend on one. Once certified, you report at least 20 CPE hours a year and 120 over each three-year cycle, and pay an annual maintenance fee.',
    },

    whyNotGeneric: {
        heading: 'Difference Between Generic Cyber Certification Vs *CISA Certification*',
        paragraphs: [
            "Kuwait's regulators have moved from guidance to evidence. CBK's CORF, issued in December 2025 as the successor to the 2020 banking Cyber Security Framework, expects regulated firms to have their resilience independently assessed every year, covering cyber controls, operational continuity and third-party risk. The NCSC's Basic Cybersecurity Controls bring a similar baseline to government. Those assessments need people trained to plan audits and judge evidence.",
            'Vendor and tool certificates prove you can operate a product. The CISA proves you can scope a risk-based engagement, test whether a control works, weigh governance and resilience, and report a conclusion that stands up to scrutiny. It is one four-hour proctored exam, backed by five years of verified experience.',
            "The gap is visible inside audit teams too. In the IIA Kuwait and Protiviti 2022 pulse survey, 19% of respondents said their internal audit function had no IT auditor. A globally recognised credential, accredited by ANSI under ISO/IEC 17024, is the clearest way to show you can fill that seat.",
        ],
    },

    accreditation: {
        heading: 'GPC and *ISACA*: What the Accreditation Means',
        paragraph: "Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA's standards. Kuwait learners join live online batches, with recordings, PPT notes and practice MCQs on our LMS.",
        whyItMatters: "Why it matters: an accredited provider is expected to teach to ISACA's current outline, so your preparation tracks the exam you will actually sit. That is the first question to put to any CISA training institute in Kuwait, before price or schedule, because outdated notes cost more time than they save.",
    },

    syllabus: {
        heading: 'What the *CISA Exam* Covers: Five Domains',
        intro: 'ISACA\'s current content outline has applied since August 2024, so any CISA certification course Kuwait professionals choose should teach it. Each domain\'s weighting shows its share of the exam:',
        parts: [
            {
                title: 'Domain 1: Information Systems Auditing Process (18%)',
                bullets: [
                    'IS audit standards, guidelines and professional ethics',
                    'Risk-based audit planning and control types',
                    'Testing, sampling and gathering audit evidence',
                    'Audit data analytics, reporting and quality assurance',
                ],
            },
            {
                title: 'Domain 2: Governance and Management of IT (18%)',
                bullets: [
                    'Laws, regulations and industry standards',
                    'IT governance, strategy, policies and enterprise risk',
                    'Privacy, data governance and data classification',
                    'Vendor management and IT performance monitoring',
                ],
            },
            {
                title: 'Domain 3: Information Systems Acquisition, Development and Implementation (12%)',
                bullets: [
                    'Project governance, business cases and feasibility',
                    'Development methodologies and control design',
                    'Testing, configuration and release management',
                    'Migration, data conversion and post-implementation review',
                ],
            },
            {
                title: 'Domain 4: Information Systems Operations and Business Resilience (26%)',
                bullets: [
                    'Asset, change, configuration and patch management',
                    'Shadow IT, end-user computing and log management',
                    'Incident and problem management, service levels and databases',
                    'Business impact analysis, backup, continuity and disaster recovery',
                ],
            },
            {
                title: 'Domain 5: Protection of Information Assets (26%)',
                bullets: [
                    'Security frameworks and identity and access management',
                    'Network, endpoint, cloud and mobile security',
                    'Data loss prevention, encryption and PKI',
                    'Security testing, monitoring, incident response and forensics',
                ],
            },
        ],
        cta: 'Join the Next CISA Batch',
        sources: [{ label: 'ISACA, CISA exam content outline', url: 'https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline' }],
    },

    preparation: {
        heading: 'Six Rules for *CISA Exam Preparation* Kuwait Professionals Can Keep',
        intro: 'CISA exam preparation Kuwait candidates can sustain has to survive year-end, inspections and assessment season. These six habits do most of the work:',
        points: [
            { title: 'Book the date before the books', text: 'Registration gives you six months to test, and you can book as soon as 48 hours after paying. Fix a date first, then plan backwards around your CORF or audit calendar.' },
            { title: 'Spend time where the marks are', text: 'Domains 4 and 5 are worth 26% each. Finance and internal auditors should give extra hours to operations, resilience and security; engineers should do the same for the audit process.' },
            { title: 'Use the Friday–Saturday weekend', text: 'Our online CISA course Kuwait learners join runs as live weekend classes, and every session is recorded, so short weekday MCQ sets fill the gaps.' },
            { title: 'Answer as the auditor', text: 'Each question has one best answer. Pick what an independent auditor would do, which usually means risk and evidence first, not the most technical fix.' },
            { title: 'Tie domains to Kuwaiti work', text: 'Link topics to what you have seen: a CORF third-party finding, an NCSC baseline gap, a core banking change. Scenario questions get easier when the situation is familiar.' },
            { title: 'Rehearse the real exam', text: 'Sit timed mocks of 150 questions in four hours. Planning to test from home? Run ISACA\'s device check early, as a work laptop may need IT approval.' },
        ],
        cta: 'Plan My CISA Preparation',
    },

    salary: {
        heading: 'IT Audit *Pay* in Kuwait: What the Data Shows',
        intro: 'Major recruiter guides for the Gulf publish no Kuwait-specific IT audit figures, so these ranges come from self-reported salary databases. Use them as a rough guide only:',
        table: {
            columns: ['Role', 'Source and basis', 'Approx. monthly pay (KWD)'],
            rows: [
                ['IT Auditor', 'Paylab Kuwait: gross monthly pay, middle 80% of reports', '673 – 1,689'],
                ['Internal Auditor (banking)', 'Paylab Kuwait: gross monthly pay, middle 80% of reports', '605 – 1,683'],
                ['Internal Audit Manager', 'Payscale Kuwait: annual base salary of KWD 15,000–22,000 (25th–75th percentile), divided by 12', '1,250 – 1,830'],
            ],
        },
        note: 'Paylab reports gross monthly pay from employee submissions; Payscale shows base salary only. Neither isolates a CISA premium, and samples for CISO and head of IT audit roles are too thin to quote. Treat the CISA as what helps you compete for the next role, not as a fixed raise.',
        sources: [
            { label: 'Paylab Kuwait, IT Auditor', url: 'https://paylab.com/kw/salaryinfo/information-technology/it-auditor?lang=en' },
            { label: 'Paylab Kuwait, Internal Auditor (banking)', url: 'https://www.paylab.com/kw/salaryinfo/banking/internal-auditor' },
            { label: 'Payscale, Internal Auditing Manager salary in Kuwait', url: 'https://www.payscale.com/research/KW/Job=Internal_Auditing_Manager/Salary' },
        ],
    },

    examStructure: {
        heading: 'How the *CISA Exam* Works',
        intro: 'You sit one computer-based exam. These are the rules to plan around:',
        table: {
            columns: ['Feature', 'Details'],
            rows: [
                ['Questions', '150 multiple-choice, four options, one best answer'],
                ['Duration', '4 hours (240 minutes)'],
                ['Scoring', 'Scaled 200 to 800; 450 or above passes'],
                ['Delivery', 'PSI test centre or remote online proctoring'],
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese (no Arabic)'],
                ['Registration window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary result on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months, full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt, the wait is 30 days before the second try and 90 days before the third and fourth.',
            'You may reschedule free of charge up to 48 hours before your appointment; inside that window you sit or forfeit the fee.',
            "Check PSI's scheduler for test-centre options in Kuwait before registering. If none suits you, remote proctoring lets you sit from a quiet room at home with a compatible device.",
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: 'The Full *CISA Certification Cost* in Kuwait',
        intro: 'ISACA bills Kuwait candidates in US dollars at its global prices. These are the CISA certification fees in Kuwait, with approximate KWD at 0.311 per USD (the dinar is pegged to an undisclosed basket, so the figure moves slightly):',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ KWD 45) plus any chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ KWD 179)', 'USD 760 (≈ KWD 236)'],
                ['Application processing fee (after passing)', 'USD 50 (≈ KWD 16)', 'USD 50 (≈ KWD 16)'],
                ['Exam and application total', 'USD 625 (≈ KWD 194) plus membership', 'USD 810 (≈ KWD 252)'],
                ['Annual certification maintenance fee', 'USD 45 (≈ KWD 14)', 'USD 85 (≈ KWD 26)'],
                ['Six-month eligibility extension', 'USD 75 (≈ KWD 23)', 'USD 75 (≈ KWD 23)'],
                ['GPC CISA course fees in Kuwait', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance, so it usually pays for itself in the first year.',
            "We found no announced change to CISA exam fees for 2027. From 1 January 2027, ISACA's new CPE policy requires at least 90 of every 120 CPE hours to align with the exam domains.",
            'Kuwait has not introduced VAT, but exam fees are non-refundable and any applicable taxes are added at checkout.',
        ],
        sources: [
            { label: 'ISACA, CISA certification (exam fees)', url: ISACA_CISA },
            { label: 'ISACA, How to get CISA certified', url: 'https://www.isaca.org/credentialing/cisa/get-cisa-certified' },
            { label: 'ISACA, Maintain your CISA', url: 'https://www.isaca.org/credentialing/cisa/maintain-cisa-certification' },
            { label: 'ISACA, Professional membership', url: 'https://www.isaca.org/membership/join-now' },
            { label: 'ISACA, CPE policy changes for 2027', url: 'https://www.isaca.org/credentialing/cpe-2027' },
        ],
    },

    comparison: {
        heading: 'CISA, CIA or IAP: Choosing for a *Kuwait* Career',
        intro: 'All three are respected, but they prove different things to a Kuwaiti employer.',
        table: {
            columns: ['', 'CISA', 'CIA', 'IAP'],
            rows: [
                ['Awarding body', 'ISACA', 'The IIA', 'The IIA'],
                ['What it proves', 'You can audit IT systems, controls and security', 'You can audit governance, risk and control across the organisation', 'You understand internal audit fundamentals'],
                ['Exams', '1 exam: 150 questions in 4 hours', '3 parts (or 1 Challenge Exam)', '1 exam'],
                ['Experience', '5 years in IS audit, control or security (up to 3 can be waived)', '1–2 years, depending on education', 'None required'],
                ['Typical holder', 'IT auditors, technology risk and cyber assurance staff', 'Senior auditors heading for manager or head of internal audit', 'Graduates and people switching into audit'],
                ['Where it fits in Kuwait', 'CORF assessments, NCSC baseline reviews, IT audit in listed and state entities', 'Internal audit units under CMA, CBK and State Audit Bureau oversight', 'A first credential that also waives CIA Part 1'],
            ],
        },
        verdict: 'If your engagements centre on systems, access, cyber and resilience, the CISA is the stronger choice. If you want to run a whole internal audit unit, the CIA is more direct, and many Kuwaiti audit leaders end up holding both. If you are just starting, the IAP is the easier first step.',
    },

    whyGpc: {
        heading: 'Why Kuwait Professionals Choose *GPC*',
        points: [
            { title: 'Accredited by ISACA', text: "GPC is an ISACA Accredited Training Organization, recognised for CISA training aligned with ISACA's standards." },
            { title: 'Taught by a CISA holder', text: 'Arpit Garg (CA, CIA, CISA) leads the classes and has mentored 1,500+ professionals over 6+ years.' },
            { title: 'Live online, every weekend', text: 'Our CISA online training in Kuwait runs as live weekend classes, with recordings when work or travel gets in the way.' },
            { title: 'An LMS you can lean on', text: 'Recorded sessions, PPT notes and practice MCQs on our LMS let you revise between classes and before your exam date.' },
            { title: 'Frameworks you will audit', text: 'Domains are taught through COBIT, ISO 27001, NIST and real audit cases, the same reference points behind CORF and NCSC controls.' },
            { title: 'Help beyond the classroom', text: 'Your mentor supports you through mock exam reviews and advice on documenting experience for your ISACA application.' },
        ],
    },

    enquiry: {
        heading: 'Get Batch Dates and *CISA Fees* for Kuwait',
        paragraph: 'Share your role and years of experience, and we will send the next batch calendar, the programme fee and a study plan for your CISA training in Kuwait.',
    },

    testimonials: {
        heading: 'Learners Who Cleared the *CISA* with GPC',
        paragraph: 'Professionals in audit, risk and security roles share how they prepared.',
    },

    finalCta: {
        heading: 'Begin Your *CISA* from Kuwait',
        paragraph: 'Ask for the batch calendar, programme fee and a study plan that fits a Kuwait working week. One call with our advisors will tell you whether the CISA is your next step.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'What is the total CISA certification cost in Kuwait?',
            answer: "ISACA's exam and application fees total USD 810 (≈ KWD 252) for non-members, or USD 625 (≈ KWD 194) for members plus the USD 145 annual membership. Training is separate, so add your provider's programme fee to get your full CISA certification cost in Kuwait.",
        },
        {
            question: 'What CISA certification fees in Kuwait apply after I pass?',
            answer: 'You pay a one-off USD 50 application fee, then annual maintenance of USD 45 as a member or USD 85 as a non-member. ISACA can change prices, so confirm the CISA certification fees in Kuwait on isaca.org before registering.',
        },
        {
            question: 'What are the CISA course fees in Kuwait at GPC?',
            answer: 'Our advisors share the current CISA course fees in Kuwait and exactly what is included, from live weekend classes to LMS recordings and mock reviews. Use the Get Started button on this page to request them.',
        },
        {
            question: 'Can I take the CISA exam from home in Kuwait?',
            answer: 'Yes. ISACA offers remote online proctoring as well as PSI test centres, so you can follow CISA online training in Kuwait and sit the exam at home, provided your device passes the compatibility check and your room meets the proctoring rules.',
        },
        {
            question: 'Is there an online CISA course Kuwait professionals can attend at weekends?',
            answer: 'Yes. The online CISA course Kuwait learners join runs as live weekend classes with full recordings on our LMS, which suits the Friday–Saturday weekend. Ask our advisors how the current timetable falls in Kuwait time.',
        },
        {
            question: 'Can I sit the CISA in Arabic?',
            answer: 'No. ISACA offers the CISA in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most candidates in Kuwait sit in English, so practise with English-language questions from day one.',
        },
        {
            question: 'Does the CISA help with CBK CORF and NCSC compliance work?',
            answer: 'It does not make you a CBK-approved assessor by itself, but it is the credential built for that kind of work: planning risk-based IT audits, testing controls and reporting conclusions. Strong CISA exam preparation Kuwait candidates can draw on includes mapping each domain to CORF and NCSC requirements.',
        },
        {
            question: 'How long does CISA preparation take?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of steady study alongside full-time work. After passing you have five years to apply, which leaves time to complete the experience requirement.',
        },
        {
            question: 'Should I take the CISA or the CIA in Kuwait?',
            answer: 'Choose the CISA if your work centres on systems, cyber and resilience, and the CIA if you want to lead an internal audit unit. A CISA certification course Kuwait auditors take often complements a CIA they already hold.',
        },
        {
            question: 'How do I pick the best CISA training provider in Kuwait?',
            answer: "Whether you choose an online provider or a classroom CISA training institute in Kuwait, check five things: ISACA ATO status, teaching on the August 2024 outline, who leads the live classes, support between sessions, and a clear split between ISACA fees and the provider's fee. That checklist says more than any 'best CISA training provider in Kuwait' claim.",
        },
    ],

    // Same schema as cisa-uae.ts (marketing brief), for Kuwait: online classes only (the
    // in-person Dubai cohort was dropped 2026-12-14). Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Kuwait from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Kuwait',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Kuwait',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Kuwait',
            },
        ],
    },

    // Visible copy is fixed by marketing; see types.ts.
    briefExceptions: {
        rules: ['accreditation.paragraph'],
        reason: "The in-person Dubai cohort was dropped (2026-12-14). Its wording was removed and the visible copy cannot be rewritten, so this text is shorter than the brief asks.",
    },
};

export default cisaKuwait;
