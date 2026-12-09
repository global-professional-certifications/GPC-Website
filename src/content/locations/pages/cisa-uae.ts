import type { LocationPageContent } from '../types';

/*
 * CISA course in UAE.
 *
 * Facts checked 2026-12-03 against:
 *  - isaca.org: CISA page (US$575 member / US$760 non-member exam fee, PSI test
 *    centres or remote proctoring, exam languages, 6-month eligibility, apply
 *    within 5 years), CISA exam content outline (5 domains and weightings),
 *    "How to get CISA certified" (5 years' IS audit, control or security
 *    experience gained within the 10 years before applying, US$50 application
 *    fee, Code of Professional Ethics, 20 CPE a year / 120 over 3 years),
 *    "Maintain your CISA" (US$45 member / US$85 non-member annual maintenance
 *    fee, due 1 January), CPE Policy Changes for 2027 page, Professional
 *    membership join page (US$145 a year plus chapter dues), CISA Associate
 *    press release (10 July 2025).
 *  - ISACA Certification Exam Candidate Guide (© 2026): 150 questions in 4
 *    hours, scaled 200–800 with 450 to pass, languages (no Arabic), waivers up
 *    to a maximum of three years, US$75 six-month extension, 48-hour
 *    reschedule rule, retake policy (4 attempts in a rolling 12 months; 30/90/90
 *    day waits), official score within ten working days, ANSI ISO/IEC 17024
 *    accreditation of the CISA.
 *  - engage.isaca.org/uaechapter (ISACA UAE Chapter, formed 1997, all seven
 *    emirates; chapter dues set by the chapter board, not published).
 *  - CBUAE Operational Risk Management Regulation (Circular 1/2026, in force
 *    14 Sep 2026: Trowers & Hamlins, Gulf News) and CBUAE Outsourcing
 *    Regulation for Banks (2021, centralbank.ae).
 *  - Cyber Security Council CIIP Policy (Sep 2025, mandatory for government and
 *    CII entities) and KPMG on the UAE IA Standard v2.1 (Nov 2025, replacing IA
 *    Regulation v1.1); Dubai Law No. 15 of 2024 on DESC and the Dubai ISR;
 *    DoH Abu Dhabi ADHICS and the AAMEN audit programme; VARA Technology and
 *    Information Rulebook (independent third-party VA/PT); PDPL (Federal
 *    Decree-Law 45/2021), DIFC Law No. 5 of 2020, ADGM DPR 2021; KPMG on the
 *    UAE e-invoicing timeline (MoF, July 2026).
 *  - Cooper Fitch UAE Salary Guide 2025 (the 2026/2027 PDFs are not openly
 *    downloadable).
 * GPC claims (ISACA ATO, Dubai in-person cohort, weekend live classes, LMS,
 * mentor credentials, 1,500+ professionals, 2–3 months typical study time)
 * come from Cisa.tsx, CisaEnrolmentLandingPage.tsx, DubaiCisaLandingPage.tsx,
 * ISACAAccreditationSection.tsx and MentorShowcase.tsx.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';

const cisaUae: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-uae',
    course: 'cisa',
    country: 'UAE',
    countryCode: 'ae',

    seo: {
        title: 'CISA Course in UAE | CISA Training, Fees & Exam Prep | GPC',
        description: 'CISA course in UAE from an ISACA Accredited Training Organization: weekend live classes or a Dubai cohort, ISACA fees in AED, eligibility, IT audit salaries and exam guidance.',
        keywords: [
            'CISA course in UAE',
            'CISA training in UAE',
            'CISA certification course UAE',
            'CISA exam preparation UAE',
            'CISA training institute in UAE',
            'CISA certification fees in UAE',
            'Best CISA training provider in UAE',
            'CISA course fees in UAE',
            'CISA online training in UAE',
            'CISA certification cost in UAE',
            'Online CISA course UAE',
        ],
    },

    hero: {
        h1: '*CISA Course in UAE* for IT Audit and Cyber Professionals',
        intro: 'New Central Bank resilience rules, Dubai ISR reviews and cloud migrations keep UAE IT auditors stretched. Our CISA course in UAE fits around that work: live weekend classes online or an in-person cohort in Dubai, all five ISACA domains taught by a CISA-qualified mentor, and help to plan your exam at a PSI test centre or by remote proctoring from home.',
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CISA Certification*?',
        paragraph: "The Certified Information Systems Auditor (CISA) is ISACA's credential for professionals who audit, control and assure information systems, earned through one exam plus verified experience.",
    },

    fit: {
        heading: 'Is the *CISA* Really Right for You in the UAE?',
        intro: 'Before you commit to CISA training in UAE, check whether you recognise yourself here. The CISA usually pays off fastest when:',
        bullets: [
            'You test IT general controls, access reviews or system migrations at a bank, insurer or exchange house, and the new Central Bank operational risk rules have put technology and third parties under the board spotlight.',
            'You work in technology risk, cyber or IT audit at a Big 4 or mid-tier firm in Dubai or Abu Dhabi and want the credential clients see on assurance and advisory proposals.',
            'You support a government or critical-sector entity that reports against the UAE Information Assurance Standard or the Dubai Information Security Regulation and want to own the audit side, not just the evidence requests.',
            "You handle GRC or data protection in DIFC, ADGM, healthcare or virtual assets, where ADHICS audits, VARA's independent penetration-testing rule and overlapping data protection regimes (federal PDPL, DIFC and ADGM) shape the control environment.",
            'You already hold the CIA, ACCA or CA and keep being handed system walkthroughs you feel underprepared for.',
            'You are a security engineer who wants to move from building controls to assessing them, or towards CISO-track and head of IT audit roles.',
            'It is probably not your first step if you have no audit, control or security experience at all. You can pass the exam early, but certification needs five years of relevant work, so check your route with an advisor first.',
        ],
        cta: 'Check If the CISA Fits Me',
    },

    eligibility: {
        heading: '*CISA Eligibility* Requirements in the UAE',
        intro: 'Anyone can sit the exam. Certification follows ISACA\'s global rules, so UAE candidates need the same experience, ethics and CPE commitments.',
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
            'UAE regulators increasingly want independent proof that technology controls work. The Central Bank\'s Operational Risk Management Regulation, in force since 14 September 2026, makes boards answerable for critical operations, ICT security and third-party dependencies. In Abu Dhabi, healthcare entities are audited against ADHICS, and VARA requires virtual asset firms to use an independent third-party auditor for vulnerability and penetration testing. Someone has to plan and sign off that work.',
            'A short IT audit workshop shows you attended, and a vendor security certificate shows you can configure a tool. The CISA tests whether you can plan a risk-based audit, gather evidence, judge governance and resilience, and report findings, in one four-hour proctored exam backed by five years of verified experience.',
            'It also travels with you. The CISA is accredited by ANSI under ISO/IEC 17024, and UAE careers often move between the Gulf, South Asia and Europe, so the effort is not tied to one employer, one regulator or one visa.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *ISACA*',
        paragraph: 'Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA\'s standards. Our in-person Dubai cohort includes the latest digital ISACA CISA Review Book and Question Bank plus a CISA exam voucher, and our online learners get recorded sessions, PPT notes and practice MCQs on our LMS.',
        whyItMatters: 'Why it matters: an accredited provider is expected to keep its teaching aligned with ISACA\'s standards, and the official review book and question bank come from the body that sets the exam. That alignment is the first thing to check in any CISA training institute in UAE, because it decides whether your limited study hours go to tested content or to outdated notes.',
    },

    syllabus: {
        heading: 'The CISA *Syllabus*: Five Domains and Their Weightings',
        intro: 'The current CISA exam content outline took effect in August 2024, so any CISA certification course UAE candidates choose should teach this version. Weightings show how much of the exam each domain carries:',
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
        heading: '*CISA Exam Preparation* UAE: Six Habits That Survive Audit Season',
        intro: 'Good CISA exam preparation UAE professionals can sustain depends less on raw hours and more on a plan that survives quarter-end and regulator visits. Six things make the difference:',
        points: [
            { title: 'Register, then book a date', text: 'Your registration gives you six months to sit the exam, and appointments can be booked as early as 48 hours after payment. Pick a date first, then plan backwards around your audit calendar.' },
            { title: 'Weight your time like the exam', text: 'Domains 4 and 5 carry 26% each. If you come from finance or internal audit, give operations, resilience and security the extra hours; if you come from cyber, do the same for the audit process.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'The UAE weekend lines up with our online CISA course UAE schedule of live weekend classes, leaving weekday evenings for short MCQ sessions.' },
            { title: 'Think like an auditor, not an engineer', text: 'Every question has one best answer. Practise choosing the response an independent auditor would give, which is often about risk and evidence rather than the most technical fix.' },
            { title: 'Map domains to UAE situations', text: 'Link each topic to something you have seen: a Central Bank outsourcing no-objection, an ADHICS audit finding or an e-invoicing system go-live. Scenario questions become easier to reason through.' },
            { title: 'Rehearse the exam conditions', text: 'Sit full timed mocks of 150 questions in four hours. If you plan to test remotely, run ISACA\'s device compatibility check early, as a company laptop may need IT approval.' },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'IT Audit and Cyber *Salary* Potential in the UAE',
        intro: 'Pay depends on employer, sector and seniority. These monthly ranges from the Cooper Fitch UAE Salary Guide 2025 show where IT audit, technology risk and security careers in the UAE lead:',
        table: {
            columns: ['Role', 'Employer type', 'Monthly salary (AED)'],
            rows: [
                ['Consultant, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '15,000 – 19,000'],
                ['Senior Consultant, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '19,000 – 26,000'],
                ['Manager, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '33,000 – 39,000'],
                ['Senior Manager, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '44,000 – 51,000'],
                ['Operational Risk Manager', 'Banking and financial services', '38,000 – 46,000'],
                ['Internal Audit Manager', 'Large local groups and multinationals', '31,000 – 41,000'],
                ['Cyber Security Manager', 'Technology, in-house', '53,000 – 64,000'],
                ['Chief Information Security Officer (CISO)', 'Technology, in-house', '88,000 – 99,000'],
            ],
        },
        note: 'Figures are basic salary plus fixed allowances and exclude bonuses. The guide does not isolate a CISA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [{ label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 }],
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
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese (no Arabic)'],
                ['Registration window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary pass status on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months; full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt, you wait 30 days before the second attempt and 90 days before each of the third and fourth.',
            'You can reschedule without penalty up to 48 hours before your appointment. Inside 48 hours, you must sit the exam or forfeit the fee.',
            'Check PSI\'s scheduler for test-centre availability in the UAE before you register, or plan for remote proctoring from a quiet room with a compatible device.',
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: '*CISA Certification Cost* in UAE',
        intro: 'ISACA charges UAE candidates its standard USD prices, with no separate local price list. These are the CISA certification fees in UAE, with approximate AED at the fixed rate of 3.6725:',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ AED 533) plus ISACA UAE Chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ AED 2,112)', 'USD 760 (≈ AED 2,791)'],
                ['Application processing fee (after you pass)', 'USD 50 (≈ AED 184)', 'USD 50 (≈ AED 184)'],
                ['Exam and application total', 'USD 625 (≈ AED 2,295) plus membership', 'USD 810 (≈ AED 2,975)'],
                ['Annual certification maintenance fee', 'USD 45 (≈ AED 165)', 'USD 85 (≈ AED 312)'],
                ['Six-month exam eligibility extension', 'USD 75 (≈ AED 275)', 'USD 75 (≈ AED 275)'],
                ['GPC CISA course fees in UAE', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. The ISACA UAE Chapter sets its own dues, shown when you join, so add them before deciding whether membership pays off.',
            'We found no announced change to CISA exam fees for 2027. From 1 January 2027, ISACA\'s new CPE policy requires at least 90 of every 120 CPE hours to align with the exam domains.',
            'Exam registration fees are non-refundable, and taxes may apply on top of these fees.',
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
        heading: 'CIA vs CISA vs IAP: Which Suits *UAE Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'Audit, control and security of information systems', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam: 150 questions in 4 hours', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control, assurance or security (up to 3 can be waived)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'IT auditors, technology risk, cyber and GRC professionals', 'Graduates and career-changers starting out'],
                ['Fit in the UAE', 'Central Bank, SCA and government internal audit functions', 'CBUAE resilience, Dubai ISR, ADHICS and VARA technology reviews', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If your audits are mostly about systems, data, cyber controls and resilience, choose the CISA. If you want to lead a whole internal audit function, the CIA is the more direct route, and many UAE audit leaders eventually hold both. If you are new to audit, the IAP is the gentler starting point.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'ISACA Accredited Training Organization', text: 'ISACA recognises GPC as an ATO, reflecting our commitment to CISA training aligned with ISACA\'s standards.' },
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Online or in Dubai', text: 'Choose CISA online training in UAE on weekends, or our in-person Dubai cohort of five intensive weekday sessions for a limited group of 25.' },
            { title: 'Built for working professionals', text: 'Live weekend sessions with recordings, PPT notes and MCQs on our LMS let you catch up when audit fieldwork runs late.' },
            { title: 'Frameworks you already use', text: 'Classes connect the domains to COBIT, ISO 27001, NIST and real audit case studies, not just exam theory.' },
            { title: 'Support after the classes', text: 'Our mentor stays with you through mock exam reviews and advice on your ISACA experience application.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CISA Course* in UAE',
        paragraph: 'Tell us your role and experience, and we will share upcoming batch and Dubai cohort dates, the programme fee and a study plan for your CISA training in UAE.',
    },

    testimonials: {
        heading: 'What Our *CISA Learners* Say',
        paragraph: 'Including a risk and fraud officer at a UAE bank who cleared the CISA with GPC.',
    },

    finalCta: {
        heading: 'Start Your *CISA Journey* in the UAE',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your UAE work schedule. One call with our advisors is enough to know if the CISA is right for you.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CISA certification cost in UAE?',
            answer: "ISACA's exam and application fees come to USD 810 (≈ AED 2,975) for non-members, or USD 625 (≈ AED 2,295) for members plus annual membership and UAE Chapter dues. Training is separate, so add your provider's programme fee to get your full CISA certification cost in UAE.",
        },
        {
            question: 'What are the CISA certification fees in UAE after I pass?',
            answer: 'You pay a one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members. Prices can change, so confirm the CISA certification fees in UAE on isaca.org before you register.',
        },
        {
            question: 'What are the CISA course fees in UAE at GPC?',
            answer: 'Our fee depends on whether you join the online weekend batch or the in-person Dubai cohort, which includes ISACA study materials and an exam voucher. Our advisors share the current CISA course fees in UAE and exactly what is included; use the Get Started button to request them.',
        },
        {
            question: 'Can I take the CISA exam online from the UAE?',
            answer: 'Yes. ISACA offers the CISA at PSI test centres and by remote online proctoring, so you can follow CISA online training in UAE and sit the exam from home, provided your device passes the compatibility check and your room meets the proctoring rules.',
        },
        {
            question: 'Is there an online CISA course UAE professionals can follow on weekends?',
            answer: 'Yes. Our online CISA course UAE learners join runs as live weekend classes with LMS recordings, which suits the Saturday–Sunday weekend. If you prefer a classroom, ask about our in-person Dubai cohort.',
        },
        {
            question: 'Is the CISA exam available in Arabic?',
            answer: 'No. ISACA currently offers the CISA in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most UAE candidates sit in English, so prepare with English-language practice questions from the start.',
        },
        {
            question: 'Can experience waivers reduce the five-year requirement?',
            answer: "Yes, up to a maximum of three years, based on qualifying education or related experience that ISACA reviews when you apply. The rest must be IS audit, control, assurance or security work within the 10 years before your application. Good CISA exam preparation UAE candidates can rely on includes checking this early.",
        },
        {
            question: 'How long does it take to prepare for the CISA?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of consistent study alongside full-time work. After passing, you have five years to apply for certification, which gives you time to complete the experience requirement.',
        },
        {
            question: 'CISA or CIA: which is better in the UAE?',
            answer: "It depends on your work. The CISA suits IT audit, technology risk and cyber assurance, where CBUAE, Dubai ISR and ADHICS reviews create demand. The CIA suits broader internal audit leadership. A CISA certification course UAE auditors take often complements a CIA they already hold.",
        },
        {
            question: 'How do I choose the best CISA training provider in UAE?',
            answer: "Whether you pick an online provider or a CISA training institute in UAE with a classroom, check five things: ISACA ATO status, teaching on the August 2024 content outline, who leads the live classes, support between sessions, and a clear split between ISACA fees and the provider's own fee. That checklist tells you more than any 'best CISA training provider in UAE' label.",
        },
    ],

    // From the marketing schema brief for this page. Batch dates, class times and the
    // Dubai venue were placeholders in the brief: add them here once confirmed.
    schema: {
        courseDescription: 'CISA course in UAE from an ISACA Accredited Training Organization: live weekend classes online or an in-person cohort in Dubai, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in the UAE',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for UAE',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Dubai',
            },
            {
                key: 'dubai',
                name: 'CISA In-Person Dubai Cohort',
                description: 'Five intensive weekday sessions for a limited group of 25, including the digital ISACA CISA Review Book, Question Bank and a CISA exam voucher.',
                mode: 'Onsite',
                sessions: 5,
                capacity: 25,
                timezone: 'Asia/Dubai',
                venue: { locality: 'Dubai', country: 'AE' },
            },
        ],
    },
};

export default cisaUae;
