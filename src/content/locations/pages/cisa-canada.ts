import type { LocationPageContent } from '../types';

/*
 * CISA course in Canada. Same copy as cisa-uae.ts, with the course and
 * location swapped and UAE-only facts replaced by Canadian equivalents.
 * Online only; the UAE page's brief exception (dropped Dubai cohort) does not
 * apply here.
 *
 * Facts checked 2026-12-14 against:
 *  - isaca.org and the ISACA Certification Exam Candidate Guide (© 2026): fees,
 *    eligibility, waivers, exam format, languages incl. French, PSI or remote
 *    proctoring, retake and reschedule rules (as in cisa-uae.ts, checked
 *    2026-12-03).
 *  - engage.isaca.org: ISACA Toronto Chapter (largest in Canada), Vancouver,
 *    Calgary and Ottawa Valley chapters (Ottawa Valley: "one of ten Canadian
 *    Chapters").
 *  - OSFI Guideline B-13, Technology and Cyber Risk Management (effective
 *    1 January 2024; governance and risk management, technology operations and
 *    resilience, cyber security); OSFI Guideline B-10, Third-Party Risk
 *    Management (effective 1 May 2024); OSFI Guideline E-21, Operational Risk
 *    Management and Resilience (published 22 Aug 2024, full adherence by
 *    1 September 2026).
 *  - CSA National Instrument 52-109 (CEO and CFO certify ICFR).
 *  - Robert Half Canada job-details pages (projected starting salaries, low /
 *    mid / high, CAD), read 2026-12-14.
 *  - USD/CAD about 1.40 (Finder, 5 Nov 2026: 1.4020).
 * GPC claims (ISACA ATO, weekend live classes, LMS, mentor credentials, 1,500+
 * professionals, 2–3 months typical study time) come from the same site
 * content as cisa-uae.ts. No GPC office in Canada is claimed.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const RH_CA = 'https://www.roberthalf.com/ca/en/job-details';

const cisaCanada: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-canada',
    course: 'cisa',
    country: 'Canada',
    countryCode: 'ca',

    seo: {
        title: 'CISA Course in Canada | CISA Training, Fees & Exam Prep | GPC',
        description: 'CISA course in Canada from an ISACA Accredited Training Organization: weekend live classes, ISACA fees in CAD, eligibility, IT audit salaries and exam guidance.',
        keywords: [
            'CISA course in Canada',
            'CISA training in Canada',
            'CISA certification course Canada',
            'CISA exam preparation Canada',
            'CISA training institute in Canada',
            'CISA certification fees in Canada',
            'Best CISA training provider in Canada',
            'CISA course fees in Canada',
            'CISA online training in Canada',
            'CISA certification cost in Canada',
            'Online CISA course Canada',
        ],
    },

    hero: {
        h1: '*CISA Course in Canada* for IT Audit and Cyber Professionals',
        intro: 'OSFI technology and resilience guidelines, ICFR certification and cloud migrations keep Canadian IT auditors stretched. Our CISA course in Canada fits around that work: live weekend classes online with every session recorded, all five ISACA domains taught by a CISA-qualified mentor, and help to plan your exam at a PSI test centre or by remote proctoring.',
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CISA Certification*?',
        paragraph: "The Certified Information Systems Auditor (CISA) is ISACA's credential for professionals who audit, control and assure information systems, earned through one exam plus verified experience.",
    },

    fit: {
        heading: 'Is the *CISA* Really Right for You in Canada?',
        intro: 'Before you commit to CISA training in Canada, check whether you recognise yourself here. The CISA usually pays off fastest when:',
        bullets: [
            'You test IT general controls, access reviews or system migrations at a bank or insurer regulated by OSFI, where Guideline B-13 has set expectations for technology and cyber risk since 1 January 2024.',
            'You work in technology risk, cyber or IT audit at a Big 4 or mid-tier firm in Toronto, Montreal, Calgary or Vancouver and want the credential clients see on assurance and advisory proposals.',
            'You support operational resilience work under OSFI Guideline E-21, which expected full adherence by 1 September 2026, and want to own the audit side, not just the evidence requests.',
            'You handle GRC at a fintech, insurer or listed company, where third-party risk under OSFI Guideline B-10 and IT general controls behind NI 52-109 certifications shape the control environment.',
            'You already hold the CIA, CPA or CA and keep being handed system walkthroughs you feel underprepared for.',
            'You are a security engineer who wants to move from building controls to assessing them, or towards CISO-track and head of IT audit roles.',
            'It is probably not your first step if you have no audit, control or security experience at all. You can pass the exam early, but certification needs five years of relevant work, so check your route with an advisor first.',
        ],
        cta: 'Check If the CISA Fits Me',
    },

    eligibility: {
        heading: '*CISA Eligibility* Requirements in Canada',
        intro: 'Anyone can sit the exam. Certification follows ISACA\'s global rules, so Canadian candidates need the same experience, ethics and CPE commitments.',
        table: {
            columns: ['Candidate profile', 'What ISACA requires', 'Your route'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience gained within the 10 years before you apply', 'Pass the exam, then apply for the CISA'],
                ['IT auditor or cyber analyst with 2–4 years', 'Up to 3 years can be met through ISACA experience waivers', 'Sit the exam now; ask ISACA which waivers you qualify for'],
                ['Graduate or career-changer with little relevant experience', 'Pass the exam, then build experience and apply within 5 years of passing', 'Exam first; ISACA members can hold the CISA Associate meanwhile'],
                ['CIA, CPA or CA holder moving into IT audit', 'Same 5-year rule; ISACA decides how much non-IS audit work counts', 'Exam, then document IS-related audit work'],
                ['Every applicant', 'Pass the exam, apply within 5 years and pay the USD 50 fee', 'Agree to the Code of Professional Ethics and CPE policy'],
            ],
        },
        note: 'ISACA reviews each waiver claim against your documents, so confirm your position with ISACA before you rely on one. Certified holders then report at least 20 CPE hours a year and 120 over each three-year cycle, and pay an annual maintenance fee.',
    },

    whyNotGeneric: {
        heading: 'Why the *CISA* and Not a Generic IT Audit or Cyber Course?',
        paragraphs: [
            'Canadian regulators increasingly want independent proof that technology controls work. OSFI\'s Guideline B-13 covers technology governance, operations, resilience and cyber security for federally regulated financial institutions, Guideline B-10 extends that to third-party providers, and Guideline E-21 asks institutions to map critical operations and set tolerances for disruption. Someone has to plan and sign off the audit work behind all of it.',
            'A short IT audit workshop shows you attended, and a vendor security certificate shows you can configure a tool. The CISA tests whether you can plan a risk-based audit, gather evidence, judge governance and resilience, and report findings, in one four-hour proctored exam backed by five years of verified experience.',
            'It also travels with you. The CISA is accredited by ANSI under ISO/IEC 17024, and Canadian careers often move between provinces, the US and overseas, so the effort is not tied to one employer, one regulator or one province.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *ISACA*',
        paragraph: 'Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA\'s standards. Canadian learners join our live weekend classes online, with every session recorded, and keep PPT notes and practice MCQs on our LMS, so a time-zone clash with a live class never costs you a single topic.',
        whyItMatters: 'Why it matters: an accredited provider is expected to keep its teaching aligned with ISACA\'s standards, and the official review book and question bank come from the body that sets the exam. That alignment is the first thing to check in any CISA training institute in Canada, because it decides whether your limited study hours go to tested content or to outdated notes.',
    },

    syllabus: {
        heading: 'The CISA *Syllabus*: Five Domains and Their Weightings',
        intro: 'The current CISA exam content outline took effect in August 2024, so any CISA certification course Canada candidates choose should teach this version. Weightings show how much of the exam each domain carries:',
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
        heading: '*CISA Exam Preparation* Canada: Six Habits That Survive Audit Season',
        intro: 'Good CISA exam preparation Canada professionals can sustain depends less on raw hours and more on a plan that survives quarter-end and regulator visits. Six things make the difference:',
        points: [
            { title: 'Register, then book a date', text: 'Your registration gives you six months to sit the exam, and appointments can be booked as early as 48 hours after payment. Pick a date first, then plan backwards around your audit calendar.' },
            { title: 'Weight your time like the exam', text: 'Domains 4 and 5 carry 26% each. If you come from finance or internal audit, give operations, resilience and security the extra hours; if you come from cyber, do the same for the audit process.' },
            { title: 'Use the Saturday–Sunday weekend', text: 'Our online CISA course Canada learners join runs as live weekend classes with every session recorded. Ask your advisor how batch timing falls in your time zone, and keep weekday evenings for short MCQ sessions.' },
            { title: 'Think like an auditor, not an engineer', text: 'Every question has one best answer. Practise choosing the response an independent auditor would give, which is often about risk and evidence rather than the most technical fix.' },
            { title: 'Map domains to Canadian situations', text: 'Link each topic to something you have seen: an OSFI B-13 self-assessment, a third-party review under B-10 or an IT general control behind an NI 52-109 certification. Scenario questions become easier to reason through.' },
            { title: 'Rehearse the exam conditions', text: 'Sit full timed mocks of 150 questions in four hours. If you plan to test remotely, run ISACA\'s device compatibility check early, as a company laptop may need IT approval.' },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'IT Audit and Cyber *Salary* Potential in Canada',
        intro: 'Pay depends on employer, sector, city and seniority. These annual projections from Robert Half Canada show where IT audit, technology risk and security careers in Canada lead:',
        table: {
            columns: ['Role', 'Robert Half data', 'Annual range (CAD)', 'Mid-point (CAD)'],
            rows: [
                ['GRC Analyst', 'Ottawa', '77,385 – 140,700', '109,043'],
                ['Cybersecurity Analyst', 'Vancouver', '87,100 – 132,600', '112,840'],
                ['Internal Auditor', 'National', '85,250 – 112,500', '99,750'],
                ['Senior Internal Auditor', 'National', '94,750 – 131,750', '113,500'],
                ['Internal Audit Manager', 'National', '113,000 – 148,000', '133,750'],
                ['Security Architect', 'Toronto', '114,730 – 167,923', '143,934'],
                ['Internal Audit Director', 'National', '135,000 – 175,000', '150,250'],
                ['Chief Audit Executive', 'National', '154,000 – 237,000', '195,500'],
            ],
        },
        note: 'Figures are Robert Half’s projected starting salaries (low to high, with the mid-point) and exclude bonuses and benefits. Robert Half does not isolate a CISA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [
            { label: 'Robert Half Canada, Information Systems Security Manager (related roles)', url: `${RH_CA}/information-systems-security-manager` },
            { label: 'Robert Half Canada, Internal Auditor', url: `${RH_CA}/internal-auditor` },
            { label: 'Robert Half Canada, Internal Audit Manager', url: `${RH_CA}/internal-audit-manager` },
            { label: 'Robert Half Canada, Chief Audit Executive', url: `${RH_CA}/chief-audit-executive` },
        ],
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
                ['Languages', 'English, French, Spanish, Simplified Chinese, German, Korean and Japanese'],
                ['Registration window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary pass status on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months; full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt, you wait 30 days before the second attempt and 90 days before each of the third and fourth.',
            'You can reschedule without penalty up to 48 hours before your appointment. Inside 48 hours, you must sit the exam or forfeit the fee.',
            'Check PSI\'s scheduler for test-centre availability in your province before you register, or plan for remote proctoring from a quiet room with a compatible device.',
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: '*CISA Certification Cost* in Canada',
        intro: 'ISACA charges Canadian candidates its standard USD prices. These are the CISA certification fees in Canada, with approximate CAD at about 1.40 Canadian dollars to the US dollar (November 2026):',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ CAD 203) plus local chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ CAD 805)', 'USD 760 (≈ CAD 1,064)'],
                ['Application processing fee (after you pass)', 'USD 50 (≈ CAD 70)', 'USD 50 (≈ CAD 70)'],
                ['Exam and application total', 'USD 625 (≈ CAD 875) plus membership', 'USD 810 (≈ CAD 1,134)'],
                ['Annual certification maintenance fee', 'USD 45 (≈ CAD 63)', 'USD 85 (≈ CAD 119)'],
                ['Six-month exam eligibility extension', 'USD 75 (≈ CAD 105)', 'USD 75 (≈ CAD 105)'],
                ['GPC CISA course fees in Canada', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. Canadian chapters such as Toronto, Vancouver, Calgary and Ottawa Valley set their own dues, shown when you join, so add them before deciding whether membership pays off.',
            'We found no announced change to CISA exam fees for 2027. From 1 January 2027, ISACA\'s new CPE policy requires at least 90 of every 120 CPE hours to align with the exam domains.',
            'Exam registration fees are non-refundable, the exchange rate moves daily, and taxes may apply on top of these fees.',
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
        heading: 'CIA vs CISA vs IAP: Which Suits *Canadian Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'Audit, control and security of information systems', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam: 150 questions in 4 hours', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control, assurance or security (up to 3 can be waived)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'IT auditors, technology risk, cyber and GRC professionals', 'Graduates and career-changers starting out'],
                ['Fit in Canada', 'OSFI-regulated institutions, listed companies and federal internal audit', 'OSFI B-13, B-10 and E-21 technology, third-party and resilience reviews', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If your audits are mostly about systems, data, cyber controls and resilience, choose the CISA. If you want to lead a whole internal audit function, the CIA is the more direct route, and many Canadian audit leaders eventually hold both. If you are new to audit, the IAP is the gentler starting point.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'ISACA Accredited Training Organization', text: 'ISACA recognises GPC as an ATO, reflecting our commitment to CISA training aligned with ISACA\'s standards.' },
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Online', text: 'Choose CISA online training in Canada on weekends, with every session recorded.' },
            { title: 'Built for working professionals', text: 'Live weekend sessions with recordings, PPT notes and MCQs on our LMS let you catch up when audit fieldwork runs late.' },
            { title: 'Frameworks you already use', text: 'Classes connect the domains to COBIT, ISO 27001, NIST and real audit case studies, not just exam theory.' },
            { title: 'Support after the classes', text: 'Our mentor stays with you through mock exam reviews and advice on your ISACA experience application.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CISA Course* in Canada',
        paragraph: 'Tell us your role and experience, and we will share upcoming batch dates, the programme fee and a study plan for your CISA training in Canada.',
    },

    testimonials: {
        heading: 'What Our *CISA Learners* Say',
        paragraph: 'IT audit and risk professionals on how they cleared the CISA with GPC.',
    },

    finalCta: {
        heading: 'Start Your *CISA Journey* in Canada',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your Canadian work schedule. One call with our advisors is enough to tell if the CISA suits you.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CISA certification cost in Canada?',
            answer: "ISACA's exam and application fees come to USD 810 (≈ CAD 1,134) for non-members, or USD 625 (≈ CAD 875) for members plus annual membership and chapter dues. Training is separate, so add your provider's programme fee to get your full CISA certification cost in Canada.",
        },
        {
            question: 'What are the CISA certification fees in Canada after I pass?',
            answer: 'You pay a one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members. Prices can change, so confirm the CISA certification fees in Canada on isaca.org before you register.',
        },
        {
            question: 'What are the CISA course fees in Canada at GPC?',
            answer: 'Our fee depends on the online weekend batch you join. Our advisors share the current CISA course fees in Canada and exactly what is included; use the Get Started button to request them.',
        },
        {
            question: 'Can I take the CISA exam online from Canada?',
            answer: 'Yes. ISACA offers the CISA at PSI test centres and by remote online proctoring, so you can follow CISA online training in Canada and sit the exam from home, provided your device passes the compatibility check and your room meets the proctoring rules.',
        },
        {
            question: 'Is there an online CISA course Canada professionals can follow on weekends?',
            answer: 'Yes. Our online CISA course Canada learners join runs as live weekend classes with LMS recordings, so a session that falls outside your hours can be watched later.',
        },
        {
            question: 'Is the CISA exam available in French?',
            answer: 'Yes. ISACA currently offers the CISA in English, French, Spanish, Simplified Chinese, German, Korean and Japanese. Pick your exam language before you start, so your practice questions match the paper you will sit.',
        },
        {
            question: 'Can experience waivers reduce the five-year requirement?',
            answer: "Yes, up to a maximum of three years, based on qualifying education or related experience that ISACA reviews when you apply. The rest must be IS audit, control, assurance or security work within the 10 years before your application. Good CISA exam preparation Canada candidates can rely on includes checking this early.",
        },
        {
            question: 'How long does it take to prepare for the CISA?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of consistent study alongside full-time work. After passing, you have five years to apply for certification, which gives you time to complete the experience requirement.',
        },
        {
            question: 'CISA or CIA: which is better in Canada?',
            answer: "It depends on your work. The CISA suits IT audit, technology risk and cyber assurance, where OSFI's B-13, B-10 and E-21 guidelines create demand. The CIA suits broader internal audit leadership. A CISA certification course Canada auditors take often complements a CIA they already hold.",
        },
        {
            question: 'How do I choose the best CISA training provider in Canada?',
            answer: "Whether you pick an online provider or a CISA training institute in Canada with a classroom, check five things: ISACA ATO status, teaching on the August 2024 content outline, who leads the live classes, support between sessions, and a clear split between ISACA fees and the provider's own fee. That checklist tells you more than any 'best CISA training provider in Canada' label.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Online classes only.
    // Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Canada from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Canada',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Canada',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                // No timezone: classes follow an India-based schedule and the country spans
                // several time zones (advisors confirm local timing), so none is stated.
            },
        ],
    },
};

export default cisaCanada;
