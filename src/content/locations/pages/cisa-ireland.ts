import type { LocationPageContent } from '../types';

/*
 * CISA course in Ireland. Same structure and copy as cisa-uae.ts, with the
 * country-specific facts replaced by Irish ones. Online only; unlike the UAE
 * page there was no in-person cohort, so no brief exception is needed.
 *
 * Facts checked 2026-12-14 against:
 *  - isaca.org: CISA page (US$575 member / US$760 non-member exam fee, PSI test
 *    centres or remote proctoring, exam languages), exam content outline,
 *    "How to get CISA certified" (5 years' experience within 10 years, up to
 *    3 years waived, US$50 application fee, CPE), "Maintain your CISA"
 *    (US$45 / US$85), membership (US$145 plus chapter dues), CPE 2027 page,
 *    Certification Exam Candidate Guide (150 questions, 4 hours, 200–800
 *    scale, 450 to pass, retake rules, ANSI ISO/IEC 17024).
 *  - engage.isaca.org/irelandchapter: ISACA Ireland Chapter (events and
 *    education across the island of Ireland; annual conference April 2026).
 *  - centralbank.ie DORA pages and FAQs (applies in full from January 2025;
 *    major ICT incident reporting to the Central Bank from 17 January 2025).
 *    DORA Article 6(6) (ICT risk management framework audited regularly under
 *    the audit plan) and Article 26 (threat-led penetration testing for
 *    firms identified by the competent authority).
 *  - Matheson, 11 Dec 2026, and Law Society Gazette, Dec 2026: National Cyber
 *    Security Bill 2026 published to transpose NIS2 and put the NCSC on a
 *    statutory footing (not yet enacted).
 *  - Data Protection Commission: lead GDPR supervisory authority for many
 *    technology multinationals with EU headquarters in Ireland.
 *  - EUR/USD about 1.085 in mid-December 2026 (Pound Sterling Live, ECB-based
 *    data), so USD 1 ≈ EUR 0.92.
 *  - Morgan McKinley Ireland Salary Guide 2026: technology permanent salary
 *    table (IT Auditor, Security Analyst, Security Architect, CISO, Dublin)
 *    and salary-calculator pages (Risk Manager, Internal Audit Manager).
 * GPC claims (ISACA ATO, weekend live classes, LMS, mentor credentials,
 * 1,500+ professionals, 2–3 months typical study time) come from the same
 * site content as cisa-uae.ts. No GPC office in Ireland is claimed.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const MM_IE_TECH = 'https://www.morganmckinley.com/ie/salary-guide/technology/permanent-salaries';

const cisaIreland: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-ireland',
    course: 'cisa',
    country: 'Ireland',
    countryCode: 'ie',

    seo: {
        title: 'CISA Course in Ireland | CISA Training, Fees & Exam Prep | GPC',
        description: 'CISA course in Ireland from an ISACA Accredited Training Organization: weekend live classes, ISACA fees in EUR, eligibility, IT audit salaries and exam guidance.',
        keywords: [
            'CISA course in Ireland',
            'CISA training in Ireland',
            'CISA certification course Ireland',
            'CISA exam preparation Ireland',
            'CISA training institute in Ireland',
            'CISA certification fees in Ireland',
            'Best CISA training provider in Ireland',
            'CISA course fees in Ireland',
            'CISA online training in Ireland',
            'CISA certification cost in Ireland',
            'Online CISA course Ireland',
        ],
    },

    hero: {
        h1: '*CISA Course in Ireland* for IT Audit and Cyber Professionals',
        intro: 'DORA reviews, NIS2 preparation and cloud migrations keep Irish IT auditors stretched. Our CISA course in Ireland fits around that work: live weekend classes online with every session recorded, all five ISACA domains taught by a CISA-qualified mentor, and help to plan your exam at a PSI test centre or by remote proctoring from home, whichever suits you.',
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CISA Certification*?',
        paragraph: "The Certified Information Systems Auditor (CISA) is ISACA's credential for professionals who audit, control and assure information systems, earned through one exam plus verified experience.",
    },

    fit: {
        heading: 'Is the *CISA* Really Right for You in Ireland?',
        intro: 'Before you commit to CISA training in Ireland, check whether you recognise yourself here. The CISA usually pays off fastest when:',
        bullets: [
            'You test IT general controls, access reviews or system migrations at a bank, insurer, payments firm or fund administrator, and DORA has put ICT risk and third-party providers under the board spotlight since January 2025.',
            'You work in technology risk, cyber or IT audit at a Big 4 or mid-tier firm in Dublin or Cork and want the credential clients see on assurance and advisory proposals.',
            'You support an organisation preparing for NIS2, which the National Cyber Security Bill 2026 would bring into Irish law with the National Cyber Security Centre as lead authority, and want to own the audit side, not just the evidence requests.',
            'You handle GRC or data protection at a technology multinational with its EU headquarters in Dublin, where the Data Protection Commission is often the lead GDPR supervisor and control evidence is scrutinised closely.',
            'You already hold the CIA, ACCA or Chartered Accountants Ireland qualification and keep being handed system walkthroughs you feel underprepared for.',
            'You are a security engineer who wants to move from building controls to assessing them, or towards CISO-track and head of IT audit roles.',
            'It is probably not your first step if you have no audit, control or security experience at all. You can pass the exam early, but certification needs five years of relevant work, so check your route with an advisor first.',
        ],
        cta: 'Check If the CISA Fits Me',
    },

    eligibility: {
        heading: '*CISA Eligibility* Requirements in Ireland',
        intro: "Anyone can sit the exam. Certification follows ISACA's global rules, so Irish candidates need the same experience, ethics and CPE commitments.",
        table: {
            columns: ['Candidate profile', 'What ISACA requires', 'Your route'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience gained within the 10 years before you apply', 'Pass the exam, then apply for the CISA'],
                ['IT auditor or cyber analyst with 2–4 years', 'Up to 3 years can be met through ISACA experience waivers', 'Sit the exam now; ask ISACA which waivers you qualify for'],
                ['Graduate or career-changer with little relevant experience', 'Pass the exam, then build experience and apply within 5 years of passing', 'Exam first; ISACA members can hold the CISA Associate meanwhile'],
                ['CIA, ACCA or CA holder moving into IT audit', 'Same 5-year rule; ISACA decides how much non-IS audit work counts', 'Exam, then document IS-related audit work'],
                ['Every applicant', 'Pass the exam, apply within 5 years and pay the USD 50 fee', 'Agree to the Code of Professional Ethics and CPE policy'],
            ],
        },
        note: 'ISACA reviews each waiver claim against your documents, so confirm your position with ISACA before you rely on one. Certified holders then report at least 20 CPE hours a year and 120 over each three-year cycle, and pay an annual maintenance fee.',
    },

    whyNotGeneric: {
        heading: 'Why the *CISA* and Not a Generic IT Audit or Cyber Course?',
        paragraphs: [
            "Irish regulators increasingly want independent proof that technology controls work. DORA, which applies in full since January 2025, requires financial entities to audit their ICT risk management framework regularly under their audit plan, and firms identified by the competent authority must run threat-led penetration testing. NIS2 is on its way into Irish law through the National Cyber Security Bill 2026. Someone has to plan and sign off that work.",
            'A short IT audit workshop shows you attended, and a vendor security certificate shows you can configure a tool. The CISA tests whether you can plan a risk-based audit, gather evidence, judge governance and resilience, and report findings, in one four-hour proctored exam backed by five years of verified experience.',
            'It also travels with you. The CISA is accredited by ANSI under ISO/IEC 17024, and Irish careers often move between Dublin, London, continental Europe and beyond, so the effort is not tied to one employer, one regulator or one country.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *ISACA*',
        paragraph: "Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA's standards. Irish learners join our live weekend classes online and keep recorded sessions, PPT notes and practice MCQs on our LMS, guided by a CISA-qualified mentor who ties each domain to real IT audit engagements.",
        whyItMatters: "Why it matters: an accredited provider is expected to keep its teaching aligned with ISACA's standards, and the official review book and question bank come from the body that sets the exam. That alignment is the first thing to check in any CISA training institute in Ireland, because it decides whether your limited study hours go to tested content or to outdated notes.",
    },

    syllabus: {
        heading: 'The CISA *Syllabus*: Five Domains and Their Weightings',
        intro: 'The current CISA exam content outline took effect in August 2024, so any CISA certification course Ireland candidates choose should teach this version. Weightings show how much of the exam each domain carries:',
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
        cta: 'Enrol in the CISA Programme',
        sources: [{ label: 'ISACA, CISA exam content outline', url: 'https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline' }],
    },

    preparation: {
        heading: '*CISA Exam Preparation* Ireland: Six Habits That Survive Audit Season',
        intro: 'Good CISA exam preparation Ireland professionals can sustain depends less on raw hours and more on a plan that survives quarter-end and regulator visits. Six things make the difference:',
        points: [
            { title: 'Register, then book a date', text: 'Your registration gives you six months to sit the exam, and appointments can be booked as early as 48 hours after payment. Pick a date first, then plan backwards around your audit calendar.' },
            { title: 'Weight your time like the exam', text: 'Domains 4 and 5 carry 26% each. If you come from finance or internal audit, give operations, resilience and security the extra hours; if you come from cyber, do the same for the audit process.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'Our online CISA course Ireland learners join runs as live weekend classes, with every session recorded. An advisor confirms how the batch timing falls in Irish time, and weekday evenings suit short MCQ sessions.' },
            { title: 'Think like an auditor, not an engineer', text: 'Every question has one best answer. Practise choosing the response an independent auditor would give, which is often about risk and evidence rather than the most technical fix.' },
            { title: 'Map domains to Irish situations', text: 'Link each topic to something you have seen: a DORA ICT third-party register, a major incident report to the Central Bank or a GDPR data protection review. Scenario questions become easier to reason through.' },
            { title: 'Rehearse the exam conditions', text: "Sit full timed mocks of 150 questions in four hours. If you plan to test remotely, run ISACA's device compatibility check early, as a company laptop may need IT approval." },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'IT Audit and Cyber *Salary* Potential in Ireland',
        intro: 'Pay depends on employer, sector and seniority. These annual Dublin ranges from the Morgan McKinley Ireland Salary Guide 2026 show where IT audit, technology risk and security careers in Ireland lead:',
        table: {
            columns: ['Role', 'Experience', 'Annual salary (EUR)'],
            rows: [
                ['IT Auditor', '0–3 years', '55,000 – 65,000'],
                ['IT Auditor', '3–5 years', '65,000 – 75,000'],
                ['IT Auditor', '5+ years', '75,000 – 90,000'],
                ['Security Analyst', '3–5 years', '55,000 – 70,000'],
                ['Security Architect', '5+ years', '85,000 – 130,000'],
                ['Internal Audit Manager', 'Average', '75,000 – 100,000'],
                ['Risk Manager', 'Average', '85,000 – 95,000'],
                ['Chief Information Security Officer (CISO)', 'Average', '140,000 – 300,000'],
            ],
        },
        note: "Figures are Morgan McKinley's 2026 permanent salary estimates for Dublin, drawn from its placement data; they vary by industry and employer. The guide does not isolate a CISA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.",
        sources: [{ label: 'Morgan McKinley, Ireland Salary Guide 2026 (Technology)', url: MM_IE_TECH }],
    },

    examStructure: {
        heading: 'CISA *Exam Structure*: Questions, Time and Passing Score',
        intro: 'The CISA is a single computer-based exam. These are the facts to plan around:',
        table: {
            columns: ['Feature', 'Details'],
            rows: [
                ['Questions', '150 multiple-choice, each with four options and one best answer'],
                ['Duration', '4 hours (240 minutes)'],
                ['Scoring', 'Scaled from 200 to 800; 450 or higher passes'],
                ['Delivery', 'PSI test centre or remote online proctoring'],
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese'],
                ['Registration window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary pass status on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months; full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt, you wait 30 days before the second attempt and 90 days before each of the third and fourth.',
            'You can reschedule without penalty up to 48 hours before your appointment. Inside 48 hours, you must sit the exam or forfeit the fee.',
            "Check PSI's scheduler for test-centre availability in Ireland before you register, or plan for remote proctoring from a quiet room with a compatible device.",
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: '*CISA Certification Cost* in Ireland',
        intro: 'ISACA charges Irish candidates its standard USD prices, with no separate local price list. These are the CISA certification fees in Ireland, with approximate EUR at about 0.92 per dollar (mid-December 2026):',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ EUR 133) plus ISACA Ireland Chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ EUR 529)', 'USD 760 (≈ EUR 699)'],
                ['Application processing fee (after you pass)', 'USD 50 (≈ EUR 46)', 'USD 50 (≈ EUR 46)'],
                ['Exam and application total', 'USD 625 (≈ EUR 575) plus membership', 'USD 810 (≈ EUR 745)'],
                ['Annual certification maintenance fee', 'USD 45 (≈ EUR 41)', 'USD 85 (≈ EUR 78)'],
                ['Six-month exam eligibility extension', 'USD 75 (≈ EUR 69)', 'USD 75 (≈ EUR 69)'],
                ['GPC CISA course fees in Ireland', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. The ISACA Ireland Chapter sets its own dues, shown when you join, so add them before deciding whether membership pays off.',
            "We found no announced change to CISA exam fees for 2027. From 1 January 2027, ISACA's new CPE policy requires at least 90 of every 120 CPE hours to align with the exam domains.",
            'Exam registration fees are non-refundable. The euro amounts move with the exchange rate, and taxes may apply on top of these fees.',
        ],
        sources: [
            { label: 'ISACA, CISA certification (exam fees)', url: ISACA_CISA },
            { label: 'ISACA, How to get CISA certified', url: 'https://www.isaca.org/credentialing/cisa/get-cisa-certified' },
            { label: 'ISACA, Maintain your CISA', url: 'https://www.isaca.org/credentialing/cisa/maintain-cisa-certification' },
            { label: 'ISACA, Professional membership', url: 'https://www.isaca.org/membership/join-now' },
            { label: 'ISACA, CPE policy changes for 2027', url: 'https://www.isaca.org/credentialing/cpe-2027' },
            { label: 'ISACA Ireland Chapter', url: 'https://engage.isaca.org/irelandchapter/aboutchapter' },
        ],
    },

    comparison: {
        heading: 'CIA vs CISA vs IAP: Which Suits *Irish Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'Audit, control and security of information systems', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam: 150 questions in 4 hours', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control, assurance or security (up to 3 can be waived)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'IT auditors, technology risk, cyber and GRC professionals', 'Graduates and career-changers starting out'],
                ['Fit in Ireland', 'Central Bank-regulated firms, credit unions and State body internal audit', 'DORA ICT risk reviews, NIS2 readiness and GDPR control testing', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If your audits are mostly about systems, data, cyber controls and resilience, choose the CISA. If you want to lead a whole internal audit function, the CIA is the more direct route, and many audit leaders eventually hold both. If you are new to audit, the IAP is the gentler starting point.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'ISACA Accredited Training Organization', text: "ISACA recognises GPC as an ATO, reflecting our commitment to CISA training aligned with ISACA's standards." },
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Online', text: 'Choose CISA online training in Ireland on weekends.' },
            { title: 'Built for working professionals', text: 'Live weekend sessions with recordings, PPT notes and MCQs on our LMS let you catch up when audit fieldwork runs late.' },
            { title: 'Frameworks you already use', text: 'Classes connect the domains to COBIT, ISO 27001, NIST and real audit case studies, not just exam theory.' },
            { title: 'Support after the classes', text: 'Our mentor stays with you through mock exam reviews and advice on your ISACA experience application.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CISA Course* in Ireland',
        paragraph: 'Tell us your role and experience, and we will share upcoming batch dates, the programme fee and a study plan for your CISA training in Ireland.',
    },

    testimonials: {
        heading: 'What Our *CISA Learners* Say',
        paragraph: 'Professionals who cleared the CISA with GPC, in their own words.',
    },

    finalCta: {
        heading: 'Start Your *CISA Journey* in Ireland',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your Irish work schedule. One call with our advisors is enough to know if the CISA is right for you.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CISA certification cost in Ireland?',
            answer: "ISACA's exam and application fees come to USD 810 (≈ EUR 745) for non-members, or USD 625 (≈ EUR 575) for members plus annual membership and Ireland Chapter dues. Training is separate, so add your provider's programme fee to get your full CISA certification cost in Ireland.",
        },
        {
            question: 'What are the CISA certification fees in Ireland after I pass?',
            answer: 'You pay a one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members. Prices can change, so confirm the CISA certification fees in Ireland on isaca.org before you register.',
        },
        {
            question: 'What are the CISA course fees in Ireland at GPC?',
            answer: 'Our fee depends on the online weekend batch you join. Our advisors share the current CISA course fees in Ireland and exactly what is included; use the Get Started button to request them.',
        },
        {
            question: 'Can I take the CISA exam online from Ireland?',
            answer: 'Yes. ISACA offers the CISA at PSI test centres and by remote online proctoring, so you can follow CISA online training in Ireland and sit the exam from home, provided your device passes the compatibility check and your room meets the proctoring rules.',
        },
        {
            question: 'Is there an online CISA course Ireland professionals can follow on weekends?',
            answer: 'Yes. Our online CISA course Ireland learners join runs as live weekend classes with LMS recordings, so you can catch up on any session that clashes with your week.',
        },
        {
            question: 'Which languages is the CISA exam available in?',
            answer: 'ISACA currently offers the CISA in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most candidates in Ireland sit in English, so prepare with English-language practice questions from the start.',
        },
        {
            question: 'Can experience waivers reduce the five-year requirement?',
            answer: "Yes, up to a maximum of three years, based on qualifying education or related experience that ISACA reviews when you apply. The rest must be IS audit, control, assurance or security work within the 10 years before your application. Good CISA exam preparation Ireland candidates can rely on includes checking this early.",
        },
        {
            question: 'How long does it take to prepare for the CISA?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of consistent study alongside full-time work. After passing, you have five years to apply for certification, which gives you time to complete the experience requirement.',
        },
        {
            question: 'CISA or CIA: which is better in Ireland?',
            answer: "It depends on your work. The CISA suits IT audit, technology risk and cyber assurance, where DORA, NIS2 and GDPR create demand. The CIA suits broader internal audit leadership. A CISA certification course Ireland auditors take often complements a CIA they already hold.",
        },
        {
            question: 'How do I choose the best CISA training provider in Ireland?',
            answer: "Whether you pick an online provider or a CISA training institute in Ireland with a classroom, check five things: ISACA ATO status, teaching on the August 2024 content outline, who leads the live classes, support between sessions, and a clear split between ISACA fees and the provider's own fee. That checklist tells you more than any 'best CISA training provider in Ireland' label.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Online classes only.
    // Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Ireland from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Ireland',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Ireland',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Europe/Dublin',
            },
        ],
    },
};

export default cisaIreland;
