import type { LocationPageContent } from '../types';

/*
 * CISA course in USA.
 *
 * Copy follows the CISA UAE page (cisa-uae.ts), with the location changed and
 * every UAE-only fact replaced by its US equivalent. Online classes only; the
 * UAE page's brief exception (the dropped Dubai cohort) does not apply here.
 *
 * Facts checked 2026-12-14 against:
 *  - isaca.org: CISA page (US$575 member / US$760 non-member exam fee, PSI test
 *    centres or remote proctoring, exam languages), CISA exam content outline,
 *    "How to get CISA certified" (5 years' experience within 10 years, US$50
 *    application fee), "Maintain your CISA" (US$45 / US$85), CPE 2027 page,
 *    Professional membership (US$145 plus chapter dues); ISACA press releases
 *    datelined Schaumburg, Illinois (headquarters).
 *  - ISACA Certification Exam Candidate Guide (2026): 150 questions in 4 hours,
 *    200–800 scale with 450 to pass, waivers up to 3 years, retake policy,
 *    ANSI ISO/IEC 17024 accreditation.
 *  - SEC, Cybersecurity Risk Management, Strategy, Governance, and Incident
 *    Disclosure (Release 33-11216, 2023): Form 8-K Item 1.05 within four
 *    business days of a materiality determination (most registrants from
 *    18 Dec 2023); Regulation S-K Item 106 annual disclosure of cyber risk
 *    management and board oversight.
 *  - NYDFS 23 NYCRR Part 500, Second Amendment (1 Nov 2023): Class A companies
 *    must have an annual independent audit of their cybersecurity programme
 *    (internal or external auditors), from 29 Apr 2024.
 *  - FFIEC IT Examination Handbook (Audit booklet) used by US bank examiners.
 *  - SOX 404 (management's annual assessment of ICFR, which relies on IT
 *    general controls).
 *  - BLS Occupational Outlook Handbook, May 2025 median pay: accountants and
 *    auditors USD 83,680; information security analysts USD 129,180;
 *    financial examiners USD 94,160; computer and information systems
 *    managers USD 175,140; compliance officers USD 80,730.
 * GPC claims (ISACA ATO, weekend live classes, LMS, mentor credentials,
 * 1,500+ professionals, 2–3 months typical study time) come from content
 * already published on this site. No GPC office in the USA is claimed, and
 * no US learner is named.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const BLS_OOH = 'https://www.bls.gov/ooh';

const cisaUsa: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-usa',
    course: 'cisa',
    country: 'USA',
    countryCode: 'us',

    seo: {
        title: 'CISA Course in USA | CISA Training, Fees & Exam Prep | GPC',
        description: 'CISA course in USA from an ISACA Accredited Training Organization: weekend live classes, ISACA fees in USD, eligibility, IT audit salaries and exam guidance.',
        keywords: [
            'CISA course in USA',
            'CISA training in USA',
            'CISA certification course USA',
            'CISA exam preparation USA',
            'CISA training institute in USA',
            'CISA certification fees in USA',
            'Best CISA training provider in USA',
            'CISA course fees in USA',
            'CISA online training in USA',
            'CISA certification cost in USA',
            'Online CISA course USA',
        ],
    },

    hero: {
        h1: '*CISA Course in USA* for IT Audit and Cyber Professionals',
        intro: 'SOX IT general control testing, SEC cyber disclosure rules and cloud migrations keep US IT auditors stretched. Our CISA course in USA fits around that work: live weekend classes online with every session recorded, all five ISACA domains taught by a CISA-qualified mentor, and help to plan your exam at a PSI test centre or by remote proctoring from home.',
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: 'What Is the *CISA Certification*?',
        paragraph: "The Certified Information Systems Auditor (CISA) is ISACA's credential for professionals who audit, control and assure information systems, earned through one exam plus verified experience.",
    },

    fit: {
        heading: 'Is the *CISA* Really Right for You in the USA?',
        intro: 'Before you commit to CISA training in USA, check whether you recognise yourself here. The CISA usually pays off fastest when:',
        bullets: [
            'You test IT general controls, access reviews or system changes for SOX 404 at a public company, bank or insurer, where technology controls feed straight into the annual assessment of internal control over financial reporting.',
            'You work in technology risk, cyber or IT audit at a Big 4 or mid-tier firm in New York, Chicago or Dallas and want the credential clients see on assurance and advisory proposals.',
            "You work for a bank, insurer or financial firm regulated by New York's Department of Financial Services, whose 2023 Part 500 amendments require larger Class A companies to have their cybersecurity programme independently audited every year.",
            'You handle GRC or cyber risk at a public company, where SEC rules since December 2023 require a material cyber incident to be disclosed within four business days of deciding it is material, plus annual reporting on cyber risk management and board oversight.',
            'You already hold the CIA, CPA or CA and keep being handed system walkthroughs you feel underprepared for.',
            'You are a security engineer who wants to move from building controls to assessing them, or towards CISO-track and head of IT audit roles.',
            'It is probably not your first step if you have no audit, control or security experience at all. You can pass the exam early, but certification needs five years of relevant work, so check your route with an advisor first.',
        ],
        cta: 'Check If the CISA Fits Me',
    },

    eligibility: {
        heading: '*CISA Eligibility* Requirements in the USA',
        intro: 'Anyone can sit the exam. Certification follows ISACA\'s global rules, so US candidates need the same experience, ethics and CPE commitments.',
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
            "US regulators increasingly want independent proof that technology controls work. Under the SEC's cybersecurity rules, public companies must describe in every annual report how they manage cyber risk and how the board oversees it. New York's DFS requires Class A companies to have their cybersecurity programme independently audited each year, and bank examiners review IT audit against the FFIEC IT Examination Handbook. Someone has to plan and sign off that work.",
            'A short IT audit workshop shows you attended, and a vendor security certificate shows you can configure a tool. The CISA tests whether you can plan a risk-based audit, gather evidence, judge governance and resilience, and report findings, in one four-hour proctored exam backed by five years of verified experience.',
            'It also travels with you. The CISA is accredited by ANSI under ISO/IEC 17024, and US careers often move between industries, states and countries, so the effort is not tied to one employer or one regulator.',
        ],
    },

    accreditation: {
        heading: 'How GPC Works with *ISACA*',
        paragraph: 'Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA\'s standards. US learners join our live weekend classes online, keep recorded sessions, PPT notes and practice MCQs on our LMS, and get a mentor who ties each domain to SOX IT controls, cyber reviews and real audits.',
        whyItMatters: 'Why it matters: an accredited provider is expected to keep its teaching aligned with ISACA\'s standards, and the official review book and question bank come from the body that sets the exam. That alignment is the first thing to check in any CISA training institute in USA, because it decides whether your limited study hours go to tested content or to outdated notes.',
    },

    syllabus: {
        heading: 'The CISA *Syllabus*: Five Domains and Their Weightings',
        intro: 'The current CISA exam content outline took effect in August 2024, so any CISA certification course USA candidates choose should teach this version. Weightings show how much of the exam each domain carries:',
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
        heading: '*CISA Exam Preparation* USA: Six Habits That Survive Audit Season',
        intro: 'Good CISA exam preparation USA professionals can sustain depends less on raw hours and more on a plan that survives quarter-end and regulator visits. Six things make the difference:',
        points: [
            { title: 'Register, then book a date', text: 'Your registration gives you six months to sit the exam, and appointments can be booked as early as 48 hours after payment. Pick a date first, then plan backwards around your audit calendar.' },
            { title: 'Weight your time like the exam', text: 'Domains 4 and 5 carry 26% each. If you come from finance or internal audit, give operations, resilience and security the extra hours; if you come from cyber, do the same for the audit process.' },
            { title: 'Plan around the time difference', text: 'Our online CISA course USA learners join runs as live weekend classes on an India-based schedule, with every session recorded. An advisor confirms how batch timing falls in your US time zone; keep weekday evenings for short MCQ sessions.' },
            { title: 'Think like an auditor, not an engineer', text: 'Every question has one best answer. Practise choosing the response an independent auditor would give, which is often about risk and evidence rather than the most technical fix.' },
            { title: 'Map domains to US situations', text: 'Link each topic to something you have seen: a SOX IT general control deficiency, an NYDFS cybersecurity audit or a cloud migration go-live. Scenario questions become easier to reason through.' },
            { title: 'Rehearse the exam conditions', text: 'Sit full timed mocks of 150 questions in four hours. If you plan to test remotely, run ISACA\'s device compatibility check early, as a company laptop may need IT approval.' },
        ],
        cta: 'Discuss My Study Plan with an Advisor',
    },

    salary: {
        heading: 'IT Audit and Cyber *Salary* Potential in the USA',
        intro: 'Pay depends on employer, state and seniority. These national medians from the US Bureau of Labor Statistics (May 2025) show where IT audit, technology risk and security careers in the USA lead:',
        table: {
            columns: ['Role', 'BLS occupation group', 'Median pay (USD a year)'],
            rows: [
                ['IT Auditor or IT Audit Senior', 'Accountants and auditors', '83,680'],
                ['Compliance or Technology Risk Officer', 'Compliance officers', '80,730'],
                ['Bank IT Examiner', 'Financial examiners', '94,160'],
                ['Information Security Analyst', 'Information security analysts', '129,180'],
                ['Head of IT Audit, IT Director or CISO', 'Computer and information systems managers', '175,140'],
            ],
        },
        note: 'Figures are national median annual wages for each BLS occupation group, half of workers earn more and half less, and they exclude overtime and most bonuses. BLS does not track IT auditors separately or isolate a CISA premium, so treat the certification as what helps you compete for the next row, not as a fixed pay rise.',
        sources: [
            { label: 'BLS, Occupational Outlook Handbook: Accountants and Auditors', url: `${BLS_OOH}/business-and-financial/accountants-and-auditors.htm` },
            { label: 'BLS, Occupational Outlook Handbook: Compliance Officers', url: `${BLS_OOH}/business-and-financial/compliance-officers.htm` },
            { label: 'BLS, Occupational Outlook Handbook: Financial Examiners', url: `${BLS_OOH}/business-and-financial/financial-examiners.htm` },
            { label: 'BLS, Occupational Outlook Handbook: Information Security Analysts', url: `${BLS_OOH}/computer-and-information-technology/information-security-analysts.htm` },
            { label: 'BLS, Occupational Outlook Handbook: Computer and Information Systems Managers', url: `${BLS_OOH}/management/computer-and-information-systems-managers.htm` },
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
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese'],
                ['Registration window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary pass status on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months; full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt, you wait 30 days before the second attempt and 90 days before each of the third and fourth.',
            'You can reschedule without penalty up to 48 hours before your appointment. Inside 48 hours, you must sit the exam or forfeit the fee.',
            'Check PSI\'s scheduler for test-centre availability near you in the US before you register, or plan for remote proctoring from a quiet room with a compatible device.',
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: '*CISA Certification Cost* in USA',
        intro: 'ISACA, headquartered in Schaumburg, Illinois, sets its prices in US dollars, so there is no conversion to worry about. These are the CISA certification fees in USA:',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 plus local chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575', 'USD 760'],
                ['Application processing fee (after you pass)', 'USD 50', 'USD 50'],
                ['Exam and application total', 'USD 625 plus membership', 'USD 810'],
                ['Annual certification maintenance fee', 'USD 45', 'USD 85'],
                ['Six-month exam eligibility extension', 'USD 75', 'USD 75'],
                ['GPC CISA course fees in USA', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. Each US chapter sets its own dues, shown when you join, so add them before deciding whether membership pays off.',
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
        heading: 'CIA vs CISA vs IAP: Which Suits *US Professionals* Best?',
        intro: 'All three are respected credentials, but they answer different career questions.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Awarding body', 'The IIA', 'ISACA', 'The IIA'],
                ['Focus', 'Internal audit across the whole organisation', 'Audit, control and security of information systems', 'Foundational internal audit knowledge'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam: 150 questions in 4 hours', '1 exam'],
                ['Experience', '1–2 years, depending on education', '5 years in IS audit, control, assurance or security (up to 3 can be waived)', 'None required'],
                ['Best for', 'Auditors heading for manager, director or CAE roles', 'IT auditors, technology risk, cyber and GRC professionals', 'Graduates and career-changers starting out'],
                ['Fit in the USA', 'NYSE-listed companies, SOX programmes, bank and government audit functions', 'SOX IT general controls, SEC cyber disclosure, NYDFS audits and bank IT examinations', 'A first step that also waives CIA Part 1'],
            ],
        },
        verdict: 'If your audits are mostly about systems, data, cyber controls and resilience, choose the CISA. If you want to lead a whole internal audit function, the CIA is the more direct route, and many US audit leaders eventually hold both. If you are new to audit, the IAP is the gentler starting point.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications*',
        points: [
            { title: 'ISACA Accredited Training Organization', text: 'ISACA recognises GPC as an ATO, reflecting our commitment to CISA training aligned with ISACA\'s standards.' },
            { title: 'Mentor-led live classes', text: 'Learn from Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years, and ask questions as you go.' },
            { title: 'Online', text: 'Choose CISA online training in USA on weekends.' },
            { title: 'Built for working professionals', text: 'Live weekend sessions with recordings, PPT notes and MCQs on our LMS let you catch up when audit fieldwork runs late or the live slot falls outside your day.' },
            { title: 'Frameworks you already use', text: 'Classes connect the domains to COBIT, ISO 27001, NIST and real audit case studies, not just exam theory.' },
            { title: 'Support after the classes', text: 'Our mentor stays with you through mock exam reviews and advice on your ISACA experience application.' },
        ],
    },

    enquiry: {
        heading: 'Enquire About the *CISA Course* in USA',
        paragraph: 'Tell us your role and experience, and we will share upcoming batch dates, the programme fee and a study plan for your CISA training in USA.',
    },

    testimonials: {
        heading: 'What Our *CISA Learners* Say',
        paragraph: 'IT auditors and risk professionals from India, the Gulf and beyond on how they cleared the CISA with GPC.',
    },

    finalCta: {
        heading: 'Start Your *CISA Journey* in the USA',
        paragraph: 'Get the batch calendar, programme fee and a study plan built around your US work schedule. One call with our advisors is enough to know if the CISA is right for you.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'How much is the CISA certification cost in USA?',
            answer: "ISACA's exam and application fees come to USD 810 for non-members, or USD 625 for members plus annual membership and chapter dues. Training is separate, so add your provider's programme fee to get your full CISA certification cost in USA.",
        },
        {
            question: 'What are the CISA certification fees in USA after I pass?',
            answer: 'You pay a one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members. Prices can change, so confirm the CISA certification fees in USA on isaca.org before you register.',
        },
        {
            question: 'What are the CISA course fees in USA at GPC?',
            answer: 'Our fee depends on the online weekend batch you join. Our advisors share the current CISA course fees in USA and exactly what is included; use the Get Started button to request them.',
        },
        {
            question: 'Can I take the CISA exam online from the USA?',
            answer: 'Yes. ISACA offers the CISA at PSI test centres and by remote online proctoring, so you can follow CISA online training in USA and sit the exam from home, provided your device passes the compatibility check and your room meets the proctoring rules.',
        },
        {
            question: 'Is there an online CISA course USA professionals can follow on weekends?',
            answer: 'Yes. Our online CISA course USA learners join runs as live weekend classes with LMS recordings, so you can attend live where the timing suits your time zone and catch up on the rest.',
        },
        {
            question: 'Is the CISA exam available in Spanish?',
            answer: 'Yes. ISACA currently offers the CISA in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Whichever language you choose, prepare with practice questions in that language from the start.',
        },
        {
            question: 'Can experience waivers reduce the five-year requirement?',
            answer: "Yes, up to a maximum of three years, based on qualifying education or related experience that ISACA reviews when you apply. The rest must be IS audit, control, assurance or security work within the 10 years before your application. Good CISA exam preparation USA candidates can rely on includes checking this early.",
        },
        {
            question: 'How long does it take to prepare for the CISA?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of consistent study alongside full-time work. After passing, you have five years to apply for certification, which gives you time to complete the experience requirement.',
        },
        {
            question: 'CISA or CIA: which is better in the USA?',
            answer: "It depends on your work. The CISA suits IT audit, technology risk and cyber assurance, where SOX IT controls, SEC cyber disclosure and NYDFS audits create demand. The CIA suits broader internal audit leadership. A CISA certification course USA auditors take often complements a CIA they already hold.",
        },
        {
            question: 'How do I choose the best CISA training provider in USA?',
            answer: "Whether you pick an online provider or a CISA training institute in USA with a classroom, check five things: ISACA ATO status, teaching on the August 2024 content outline, who leads the live classes, support between sessions, and a clear split between ISACA fees and the provider's own fee. That checklist tells you more than any 'best CISA training provider in USA' label.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Online classes only;
    // add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in USA from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in the USA',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for USA',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                // No timezone: classes follow an India-based schedule and the country spans
                // several time zones (advisors confirm local timing), so none is stated.
            },
        ],
    },
};

export default cisaUsa;
