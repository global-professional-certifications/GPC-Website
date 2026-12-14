import type { LocationPageContent } from '../types';

/*
 * CISA course in Qatar.
 *
 * Facts checked 2026-12-04 against:
 *  - isaca.org: CISA page, CISA exam content outline, "How to get CISA
 *    certified", "Maintain your CISA", CPE policy changes for 2027,
 *    Professional membership page, and the ISACA Certification Exam Candidate
 *    Guide (© 2026). Global facts are the same as on cisa-uae.ts.
 *  - ISACA press release (2025) "ISACA introduces new chapter in Doha": the
 *    ISACA Doha Chapter formed with around 270 initial members
 *    (engage.isaca.org/dohachapter).
 *  - NCSA National Information Assurance (NIA) certification: organisations
 *    are audited against the NIA Standard by NCSA-accredited service providers
 *    and NCSA decides certification (BSI and Forvis Mazars NIA audit pages;
 *    The Peninsula, 31 Aug 2025: QIIB first bank in Qatar awarded the NIA
 *    certificate; Milaha NIA renewal, Feb 2026).
 *  - QCB: Cloud Computing Regulation (QNA, 21 Apr 2024), Data Handling and
 *    Protection Regulation (The Peninsula, 17 Feb 2025), Digital Banks
 *    regulatory framework (QNA, 2 Dec 2024); QCB 2025 review (The Peninsula,
 *    3 Aug 2026: first sector-wide cyber resilience exercise).
 *  - Law No. 13 of 2016 on Personal Data Privacy Protection, in force 2017,
 *    with a separate QFC data protection regime (DLA Piper, Chambers 2026).
 *  - Country facts reused from cia-qatar.ts: Friday–Saturday weekend, QAR peg
 *    of 3.64 to the USD, no VAT in force, Robert Walters 2026 statement that
 *    Qatar pay is closely comparable to the UAE.
 *  - Salaries: Cooper Fitch UAE Salary Guide 2025, used as a UAE benchmark
 *    (no Qatar-specific IT audit salary guide found), converted at
 *    1 AED ≈ 0.991 QAR.
 * Dropped as unverified: the 2018 QCB Technology Risks circular details
 * (vendor source only) and PSI test-centre availability in Doha (candidates
 * are told to check PSI's scheduler).
 * GPC claims (ISACA ATO, weekend live classes,
 * LMS, Arpit Garg, 1,500+ professionals, 2–3 months typical study time, QNB
 * learner testimonial) come from content already on this site. No GPC office
 * in Qatar is claimed.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const COOPER_FITCH_2025 = 'https://cooperfitch.ae/wp-content/uploads/2024/12/Salary-Guide-UAE-2025-Cooper-Fitch.pdf';
const ROBERT_WALTERS_2026 =
    'https://www.robertwalters.ae/content/dam/robert-walters-redesign/country/middle-east/files/reports---e-guides-2026/Robert%20Walters%20Middle%20East%20Salary%20Survey%202026.pdf';

const cisaQatar: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-qatar',
    course: 'cisa',
    country: 'Qatar',
    countryCode: 'qa',

    seo: {
        title: 'CISA Course in Qatar | CISA Training, Fees in QAR | GPC',
        description: 'CISA course in Qatar from an ISACA Accredited Training Organization: live weekend classes online, ISACA fees in QAR, eligibility, IT audit pay benchmarks and exam guidance for Doha candidates.',
        keywords: [
            'CISA course in Qatar',
            'CISA training in Qatar',
            'CISA certification course Qatar',
            'CISA exam preparation Qatar',
            'CISA training institute in Qatar',
            'CISA certification fees in Qatar',
            'Best CISA training provider in Qatar',
            'CISA course fees in Qatar',
            'CISA online training in Qatar',
            'CISA certification cost in Qatar',
            'Online CISA course Qatar',
        ],
    },

    hero: {
        h1: '*CISA Course in Qatar* for IT Audit and Cyber Teams',
        intro: 'NIA certification audits, new QCB cloud and data rules and fast-moving digital banking keep Doha technology auditors busy. Our CISA course in Qatar is built around that load: live weekend classes online with a CISA-qualified mentor, recordings for the weeks fieldwork overruns, and guidance on sitting the exam at a PSI centre or by remote proctoring.',
        cta: 'Speak to a CISA Mentor',
    },

    whatIs: {
        heading: '*CISA Certification* at a Glance',
        paragraph: 'The CISA, awarded by ISACA, certifies professionals who audit, control and give assurance on information systems, through one proctored exam and verified work experience.',
    },

    fit: {
        heading: 'Who Should Take the *CISA* in Qatar?',
        intro: 'CISA training in Qatar asks for a few months of steady evenings and weekends. It tends to pay off when one of these describes your work:',
        bullets: [
            'You audit IT general controls, user access or core banking changes at a bank, insurer or payment provider supervised by Qatar Central Bank, whose cloud computing and data handling regulations now shape what you test.',
            'You support a ministry, state company or critical-sector entity working towards, or renewing, National Information Assurance certification with the National Cyber Security Agency.',
            'You work in technology risk or cyber advisory at a firm in West Bay or Lusail and want the audit credential clients expect on assurance engagements, including NIA readiness work.',
            'You handle privacy or GRC under the Personal Data Privacy Protection Law, or under the separate QFC regime, and need to judge whether controls really work.',
            'You already hold the CIA, ACCA or CA and are increasingly handed system walkthroughs, ERP reviews or data analytics you would like to lead with confidence.',
            'You are an infrastructure or security engineer in the energy, telecoms or aviation sector who wants to move from running controls to assessing them.',
            'Wait if you have no audit, control or security experience yet: you can pass the exam early, but certification needs five years of relevant work, so check your route first.',
        ],
        cta: 'Ask Whether the CISA Suits Me',
    },

    eligibility: {
        heading: 'Who Can Become *CISA Certified* from Qatar',
        intro: 'Anyone may sit the exam. ISACA then applies the same worldwide experience, ethics and CPE rules to every Qatar applicant.',
        table: {
            columns: ['Your starting point', 'ISACA requirement', 'Suggested route'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience gained within the 10 years before applying', 'Pass the exam, then apply for certification'],
                ['2–4 years in IT audit, cyber or technology risk', 'Up to 3 years can be met through ISACA waivers', 'Sit the exam now and confirm which waivers apply to you'],
                ['Graduate or newcomer to IT audit', 'Pass, then gain experience and apply within 5 years', 'Exam first; ISACA members can hold the CISA Associate meanwhile'],
                ['Financial or internal auditor (CIA, ACCA, CA)', 'Same 5-year rule; ISACA decides which audit work counts', 'Exam, then document your IS-related audit work'],
                ['Every applicant', 'Pass the exam, apply within 5 years, pay USD 50', 'Accept the Code of Professional Ethics and CPE policy'],
            ],
        },
        note: 'Waiver claims are checked against your documents, so confirm them with ISACA before relying on one. Once certified, you report at least 20 CPE hours a year and 120 per three-year cycle, and pay an annual maintenance fee.',
    },

    whyNotGeneric: {
        heading: '*CISA Certification* Vs Any Generic Certification in Qatar',
        paragraphs: [
            "Assurance over technology in Qatar increasingly means independent audits. NIA certification depends on an audit by an NCSA-accredited service provider before the agency decides, and QIIB became the first bank in Qatar to earn the certificate in 2025. QCB's cloud and data handling regulations give bank auditors more to test as well.",
            'A tool or vendor certificate proves you can configure a product, and a two-day workshop proves attendance. The CISA tests whether you can plan a risk-based audit, gather and weigh evidence, judge IT governance and resilience, and report findings, in a four-hour proctored exam backed by five years of verified experience.',
            'It is portable too. The CISA is accredited by ANSI under ISO/IEC 17024, and many Doha professionals move between Qatar, the wider Gulf, South Asia and Europe, so the credential keeps its value whichever employer or regulator comes next.',
        ],
    },

    accreditation: {
        heading: 'GPC and *ISACA*: Our Accreditation',
        paragraph: 'Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA standards. Learners in Qatar join our live online weekend batches and get recorded sessions, PPT notes and practice MCQs on our LMS.',
        whyItMatters: 'Why it matters: an accredited provider is expected to keep its teaching in step with what ISACA examines. Before you sign up with any CISA training institute in Qatar, ask whether it is an ISACA ATO and whether it teaches the August 2024 content outline. Those two answers decide whether your study hours go to tested material.',
    },

    syllabus: {
        heading: 'Five *CISA Domains* and What Each Is Worth',
        intro: 'The CISA exam content outline in force since August 2024 has five domains, and any CISA certification course Qatar candidates choose should be built on it. Percentages show each domain’s share of the exam:',
        parts: [
            {
                title: 'Domain 1: Information Systems Auditing Process (18%)',
                bullets: [
                    'IS audit standards, guidelines and the code of ethics',
                    'Risk-based audit planning and types of controls',
                    'Testing, sampling and collecting audit evidence',
                    'Audit data analytics, reporting and quality assurance',
                ],
            },
            {
                title: 'Domain 2: Governance and Management of IT (18%)',
                bullets: [
                    'Laws, regulations and industry standards',
                    'IT governance, strategy, policies and enterprise risk',
                    'Privacy programmes, data governance and classification',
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
                    'End-user computing, shadow IT and log management',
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
        cta: 'Reserve My Seat in the Next CISA Batch',
        sources: [{ label: 'ISACA, CISA exam content outline', url: 'https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline' }],
    },

    preparation: {
        heading: '*CISA Exam Preparation* Qatar: Six Habits That Hold Up',
        intro: 'CISA exam preparation Qatar professionals can sustain has to work around a Sunday-to-Thursday week, quarter-end reporting and certification audits. These six habits matter most:',
        points: [
            { title: 'Register, then fix your exam date', text: 'Registration gives you six months to test, and you can book as soon as 48 hours after paying. Choose the date first and plan your study weeks backwards from it.' },
            { title: 'Make Saturday your study anchor', text: 'Our CISA online training in Qatar runs live on weekends. Saturday is your day off; because Sunday is a working day in Qatar, catch Sunday sessions from the LMS recordings.' },
            { title: 'Spend time where the marks are', text: 'Domains 4 and 5 carry 26% each. Finance and internal auditors should give resilience and security extra hours; cyber specialists should do the same for the audit process.' },
            { title: 'Answer as an auditor would', text: 'Each question has one best answer. Practise picking what an independent auditor would do, which usually turns on risk and evidence rather than the cleverest technical fix.' },
            { title: 'Link domains to Qatari work', text: 'Tie topics to things you know: an NIA audit finding, a QCB cloud outsourcing review or a privacy assessment under Law No. 13 of 2016. Scenario questions get easier.' },
            { title: 'Rehearse real exam conditions', text: "Sit full timed mocks of 150 questions in four hours. For remote proctoring, run ISACA's compatibility check early, as a locked-down work laptop may not pass." },
        ],
        cta: 'Build My Study Plan with a Mentor',
    },

    salary: {
        heading: 'IT Audit and Cyber *Pay Benchmarks* for Qatar',
        intro: "We found no Qatar-specific IT audit salary guide. Robert Walters' 2026 survey says Qatar pay is closely comparable to the UAE, so these Cooper Fitch UAE 2025 ranges, converted to QAR, are the nearest benchmark:",
        table: {
            columns: ['Role', 'Employer type', 'Published range (AED per month)', 'Approx. QAR per month'],
            rows: [
                ['Consultant, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '15,000 – 19,000', '14,900 – 18,800'],
                ['Senior Consultant, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '19,000 – 26,000', '18,800 – 25,800'],
                ['Manager, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '33,000 – 39,000', '32,700 – 38,600'],
                ['Senior Manager, Cyber Security, IT Audit & Risk Advisory', 'Consulting firms', '44,000 – 51,000', '43,600 – 50,500'],
                ['Operational Risk Manager', 'Banking and financial services', '38,000 – 46,000', '37,700 – 45,600'],
                ['Internal Audit Manager', 'Large local groups and multinationals', '31,000 – 41,000', '30,700 – 40,600'],
                ['Cyber Security Manager', 'Technology, in-house', '53,000 – 64,000', '52,500 – 63,400'],
                ['Chief Information Security Officer (CISO)', 'Technology, in-house', '88,000 – 99,000', '87,200 – 98,100'],
            ],
        },
        note: 'Figures are UAE basic salary plus fixed allowances, excluding bonuses, and serve as a regional benchmark rather than a Qatar survey. No guide isolates a CISA premium, so see the credential as what makes you competitive for the next row.',
        sources: [
            { label: 'Cooper Fitch, UAE Salary Guide 2025', url: COOPER_FITCH_2025 },
            { label: 'Robert Walters, Middle East Salary Survey 2026', url: ROBERT_WALTERS_2026 },
        ],
    },

    examStructure: {
        heading: 'How the *CISA Exam* Works',
        intro: 'There is one computer-based exam, and you can take it at a test centre or online. The key numbers:',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '150 multiple-choice, four options, one best answer'],
                ['Time', '4 hours (240 minutes)'],
                ['Scoring', 'Scaled 200–800; 450 or more to pass'],
                ['Delivery', 'PSI test centre or remote online proctoring'],
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese; not Arabic'],
                ['Eligibility window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary result on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months, each at the full fee'],
            ],
        },
        notes: [
            'After a failed attempt you wait 30 days before the second try and 90 days before the third and fourth.',
            'You may reschedule free of charge up to 48 hours before your appointment; inside 48 hours you sit the exam or lose the fee.',
            "Check PSI's scheduler for test-centre availability in Qatar before you register. If none suits, remote proctoring from a quiet room in Doha is the alternative.",
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: 'Your *CISA Certification Cost* in Qatar, in QAR',
        intro: 'ISACA charges Qatar candidates its global USD prices. Converted at the riyal peg of 3.64, the CISA certification fees in Qatar are:',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ QAR 528) plus Doha Chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ QAR 2,093)', 'USD 760 (≈ QAR 2,766)'],
                ['Application processing fee (after passing)', 'USD 50 (≈ QAR 182)', 'USD 50 (≈ QAR 182)'],
                ['Exam and application total', 'USD 625 (≈ QAR 2,275) plus membership', 'USD 810 (≈ QAR 2,948)'],
                ['Annual maintenance fee', 'USD 45 (≈ QAR 164)', 'USD 85 (≈ QAR 309)'],
                ['Six-month eligibility extension', 'USD 75 (≈ QAR 273)', 'USD 75 (≈ QAR 273)'],
                ['GPC CISA course fees in Qatar', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. The ISACA Doha Chapter, formed in 2025, sets its own dues, so add them before deciding whether membership pays off.',
            'We found no announced change to CISA exam fees for 2027. From 1 January 2027, at least 90 of every 120 CPE hours must align with the exam domains under ISACA\'s new policy.',
            'Exam fees are non-refundable. Qatar had not introduced VAT at the time of writing, but any applicable local taxes would be added.',
        ],
        sources: [
            { label: 'ISACA, CISA certification (exam fees)', url: ISACA_CISA },
            { label: 'ISACA, How to get CISA certified', url: 'https://www.isaca.org/credentialing/cisa/get-cisa-certified' },
            { label: 'ISACA, Maintain your CISA', url: 'https://www.isaca.org/credentialing/cisa/maintain-cisa-certification' },
            { label: 'ISACA, Professional membership', url: 'https://www.isaca.org/membership/join-now' },
            { label: 'ISACA, new chapter in Doha (2025)', url: 'https://www.isaca.org/about-us/newsroom/press-releases/2025/isaca-introduces-new-chapter-in-doha' },
        ],
    },

    comparison: {
        heading: 'CISA, CIA or IAP: The Right Fit for *Qatar Professionals*',
        intro: 'Each credential points your career in a different direction.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it proves', 'Internal audit of governance, risk and control across the business', 'Audit, control and security of information systems', 'Core internal audit knowledge'],
                ['Exams', '3 parts, or 1 Challenge Exam if eligible', '1 exam: 150 questions in 4 hours', '1 exam'],
                ['Experience', '1–2 years with a degree', '5 years in IS audit, control or security (up to 3 waivable)', 'None'],
                ['Typical next role', 'Audit manager, head of internal audit, CAE', 'IT audit lead, technology risk manager, CISO track', 'Junior internal auditor'],
                ['Where it counts in Qatar', 'QFMA-listed companies, QCB banks, government audit units', 'QCB technology reviews, NIA certification audits, privacy assurance', 'A first credential that waives CIA Part 1'],
            ],
        },
        verdict: 'Choose the CISA if your audits are mostly about systems, data, cyber and resilience. Choose the CIA if you want to lead a whole internal audit function, and note that CISA holders can qualify for the one-part CIA Challenge Exam. New to audit? The IAP is the easier start.',
    },

    whyGpc: {
        heading: 'Why Learners Choose *Global Professional Certifications*',
        points: [
            { title: 'ISACA-accredited training', text: 'GPC is an ISACA Accredited Training Organization, so our CISA teaching is held to ISACA\'s standards.' },
            { title: 'A mentor who holds the CISA', text: 'Arpit Garg (CA, CIA, CISA) leads the classes and has mentored 1,500+ professionals over 6+ years.' },
            { title: 'Live online from Doha', text: 'Join CISA online training in Qatar through live weekend classes.' },
            { title: 'Recordings for busy weeks', text: 'Recorded sessions, PPT notes and MCQs on the LMS let you catch up when an audit or go-live runs late.' },
            { title: 'Frameworks you will use', text: 'Domains are taught through COBIT, ISO 27001, NIST and audit cases, so the learning carries into NIA and QCB work.' },
            { title: 'Support beyond the classes', text: 'Your mentor helps with mock exam reviews and with preparing your ISACA experience application after you pass.' },
        ],
    },

    enquiry: {
        heading: 'Ask About *CISA Training* in Qatar',
        paragraph: 'Tell us your role and years of experience, and an advisor will send the next batch dates, the CISA course fees in Qatar and a study plan for your CISA training in Qatar.',
    },

    testimonials: {
        heading: 'Hear from Our *CISA Learners*',
        paragraph: 'Including a Head of Internal Audit at Qatar National Bank who passed the CISA with GPC.',
    },

    finalCta: {
        heading: 'Take the Next Step Towards *Your CISA*',
        paragraph: 'Share your audit role and target exam month. We will send batch dates, the programme fee and a study plan that fits a Sunday-to-Thursday week and Qatar workloads.',
        cta: 'Send Me the CISA Plan',
    },

    faqs: [
        {
            question: 'What is the total CISA certification cost in Qatar?',
            answer: "ISACA's exam and application fees total USD 810 (≈ QAR 2,948) for non-members, or USD 625 (≈ QAR 2,275) for members plus membership and Doha Chapter dues. Add your training fee to arrive at the full CISA certification cost in Qatar.",
        },
        {
            question: 'What CISA certification fees in Qatar apply after I pass?',
            answer: 'A one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members. Confirm the latest CISA certification fees in Qatar on isaca.org before registering.',
        },
        {
            question: 'How much are the CISA course fees in Qatar at GPC?',
            answer: 'It depends on the online weekend batch you join. Our advisors share the current CISA course fees in Qatar and what is included; use the Get Started button to ask.',
        },
        {
            question: 'Can I sit the CISA exam from home in Qatar?',
            answer: 'Yes. ISACA offers remote online proctoring as well as PSI test centres, so you can study through CISA online training in Qatar and test from home, as long as your device passes the compatibility check and your room meets the rules.',
        },
        {
            question: 'Is there an online CISA course Qatar professionals can follow around work?',
            answer: 'Yes. Our online CISA course Qatar learners join runs as live weekend classes with recordings, so Sunday sessions that fall on a Qatari working day can be watched later from the LMS.',
        },
        {
            question: 'Can I take the CISA exam in Arabic?',
            answer: 'No. The CISA is offered in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most Qatar candidates sit in English, so practise with English questions from the outset.',
        },
        {
            question: 'Does NIA or QCB experience count towards the CISA?',
            answer: "Work auditing or assessing information systems controls, such as NIA readiness or QCB technology reviews, is the kind of IS audit, control and security experience ISACA looks for, but ISACA decides when you apply. Checking this early is part of sound CISA exam preparation Qatar candidates should do.",
        },
        {
            question: 'How long does CISA preparation take?',
            answer: 'Most of our learners pass after 2 to 3 months of steady study alongside a full-time job. After passing, you have five years to apply, which leaves time to complete the experience requirement.',
        },
        {
            question: 'Should I take the CISA or the CIA in Qatar?',
            answer: 'The CISA suits IT audit, technology risk and cyber assurance roles at QCB-regulated banks and NIA-certified entities; the CIA suits broader internal audit leadership. A CISA certification course Qatar auditors take often complements a CIA they already hold.',
        },
        {
            question: 'How do I choose the best CISA training provider in Qatar?',
            answer: "Whether you compare an online provider or a classroom CISA training institute in Qatar, check five things: ISACA ATO status, teaching on the August 2024 outline, who leads live classes, support between sessions and a clear split between ISACA fees and the training fee. Those checks matter more than a 'best CISA training provider in Qatar' label.",
        },
    ],

    // Same schema as cisa-uae.ts (marketing brief), for Qatar: online classes only (the
    // in-person Dubai cohort was dropped 2026-12-14). Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Qatar from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Qatar',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Qatar',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Qatar',
            },
        ],
    },

    // Visible copy is fixed by marketing; see types.ts.
    briefExceptions: {
        rules: ['accreditation.paragraph'],
        reason: "The in-person Dubai cohort was dropped (2026-12-14). Its wording was removed and the visible copy cannot be rewritten, so this text is shorter than the brief asks.",
    },
};

export default cisaQatar;
