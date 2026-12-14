import type { LocationPageContent } from '../types';

/*
 * CISA course in Oman.
 *
 * Facts checked 2026-12-04 against:
 *  - isaca.org and the ISACA Certification Exam Candidate Guide (© 2026): the
 *    same global CISA facts as cisa-uae.ts (fees, 150 questions in 4 hours,
 *    450 on 200–800, PSI test centre or remote proctoring, languages with no
 *    Arabic, 5-year experience rule with up to 3 years of waivers, USD 50
 *    application fee, USD 45/85 maintenance, USD 75 extension, retake waits,
 *    August 2024 content outline, CPE changes for 2027).
 *  - engage.isaca.org/muscatchapter (ISACA Muscat Chapter: formed 2000,
 *    sponsored by the College of Banking and Financial Studies, runs
 *    certification review classes and CPE sessions; chapter dues not
 *    published) and Oman Observer on the renewed CBFS–ISACA MoU.
 *  - CBO Regulatory Framework for Cybersecurity and Resilience (Sep 2023,
 *    per Dark Reading; Oman Observer: applies to banks, financing and leasing
 *    companies, payment service providers and money exchanges; control
 *    domains include Governance, Compliance & Audit and Third Party Supply
 *    Chain Management).
 *  - Personal Data Protection Law, RD 6/2022, in force 13 Feb 2023 (Al
 *    Tamimi); Executive Regulations, Ministerial Decision 34/2024; transition
 *    period ended Feb 2026 (CMS).
 *  - Cybercrime Law, RD 61/2026, issued 1 Jun 2026, repealing RD 12/2011
 *    (Muscat Daily, decree.om).
 *  - National Cyber Security Strategy 2026–2030 (Times of Oman, Muscat Daily,
 *    Aug 2026); Cyber Defence Centre established by RD 64/2020.
 *  - IIA Oman / Protiviti "Oman Pulse of Internal Audit Survey 2022" (39% of
 *    in-house functions had no IT auditor), reused from cia-oman.ts.
 *  - Friday–Saturday weekend; OMR peg 0.3845 (as cia-oman.ts).
 * Salary: no recruiter publishes Oman IT audit pay bands, and aggregator
 * samples (Payscale, Paylab, Naukrigulf) are thin and inconsistent, so the
 * salary table quotes no OMR figures, as on cia-oman.ts.
 * PSI test-centre availability in Muscat could not be confirmed: phrased as
 * "check PSI's scheduler", with remote proctoring as the fallback.
 * GPC claims (ISACA ATO, weekend live classes, LMS,
 * mentor credentials, 1,500+ professionals, 2–3 months typical study time)
 * come from content already on this site, as listed in cisa-uae.ts. No Oman
 * office and no Oman learners are claimed.
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const IIA_OMAN_PULSE_2022 = 'https://www.theiia.org/globalassets/site/chapters/international/oman/iia-oman---pulse-survey-2022-fv.pdf';
// OMR figures use the peg of OMR 0.3845 per USD, rounded to the nearest rial.

const cisaOman: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-oman',
    course: 'cisa',
    country: 'Oman',
    countryCode: 'om',

    seo: {
        title: 'CISA Course in Oman | CISA Training, Fees in OMR & Exam Prep | GPC',
        description: 'CISA course in Oman from an ISACA Accredited Training Organization: live weekend classes online, ISACA fees in OMR, eligibility, CBO cyber rules, PDPL and exam guidance.',
        keywords: [
            'CISA course in Oman',
            'CISA training in Oman',
            'CISA certification course Oman',
            'CISA exam preparation Oman',
            'CISA training institute in Oman',
            'CISA certification fees in Oman',
            'Best CISA training provider in Oman',
            'CISA course fees in Oman',
            'CISA online training in Oman',
            'CISA certification cost in Oman',
            'Online CISA course Oman',
        ],
    },

    hero: {
        h1: '*CISA Course in Oman* for Auditors Who Own Technology Risk',
        intro: "In many Omani audit teams there is no dedicated IT auditor, so cyber, access and data protection reviews land on whoever is closest. Our CISA course in Oman changes that: live weekend classes online with a CISA-qualified mentor, all five ISACA domains, and practical help to sit the exam at a PSI test centre or by remote proctoring from home in Oman.",
        cta: 'Talk to a CISA Advisor',
    },

    whatIs: {
        heading: '*CISA Certification* Explained',
        paragraph: "The Certified Information Systems Auditor (CISA) is ISACA's credential for auditing and assuring information systems, earned through one exam and verified experience.",
    },

    fit: {
        heading: 'Who Is Eligible for *CISA Certification* in Oman',
        intro: 'CISA training in Oman is worth the weekends when your work already touches systems, data or cyber controls. You are likely to benefit if:',
        bullets: [
            "You audit or test controls at a bank, finance and leasing company, payment service provider or money exchange that must meet the Central Bank of Oman's Regulatory Framework for Cybersecurity and Resilience, with its own compliance and audit domain.",
            'You are the internal auditor everyone calls when a system goes live or a vendor is onboarded, because your team has no IT auditor of its own.',
            "You handle privacy or GRC and are mapping processing activities now that the Personal Data Protection Law's transition period has ended and its Executive Regulations are fully enforceable.",
            'You work in technology risk or cyber advisory at a Big 4 or regional firm in Muscat and want the credential that appears on assurance proposals.',
            'You are in IT or security at a government entity, telecom operator or energy company and want to move from running controls to assessing them as the 2026–2030 National Cyber Security Strategy raises expectations.',
            'You already hold the CIA, ACCA or CA and want to stop deferring system walkthroughs to outside consultants.',
            'Pause if you have no audit, control or security experience yet. You can pass the exam early, but ISACA certifies you only once you have five years of relevant work, so check your route with an advisor first.',
        ],
        cta: 'Check If the CISA Suits Me',
    },

    eligibility: {
        heading: 'Who Can Become *CISA Certified* from Oman',
        intro: "Omani and expatriate candidates follow ISACA's global rules: anyone may sit the exam, but certification needs verified experience and an ethics commitment.",
        table: {
            columns: ['Where you are now', "ISACA's requirement", 'Suggested route'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience within the 10 years before you apply', 'Pass the exam, then submit your application'],
                ['IT auditor or security analyst with 2–4 years', 'Waivers can cover up to 3 of the 5 years', 'Sit the exam now and confirm your waivers with ISACA'],
                ['Recent graduate or career changer', 'Apply within 5 years of passing, once experience is complete', 'Exam first; ISACA members can hold the CISA Associate meanwhile'],
                ['Internal or external auditor moving into IT audit', 'Same 5-year rule; ISACA judges how much general audit work counts', 'Exam, then document the IS-related parts of your audits'],
                ['Every applicant', 'Pass the exam and pay the USD 50 application fee', 'Accept the Code of Professional Ethics and CPE policy'],
            ],
        },
        note: 'ISACA reviews waiver claims against your evidence, so do not rely on one until ISACA confirms it. Once certified, you report at least 20 CPE hours a year and 120 over each three-year cycle, and pay an annual maintenance fee. ISACA Muscat Chapter CPE sessions can count towards those hours.',
    },

    whyNotGeneric: {
        heading: 'Why a Recognized *CISA Course* Beats a Short Course',
        paragraphs: [
            "Oman's technology rules have moved from guidance to obligation. The Central Bank's cybersecurity and resilience framework sets minimum requirements for banks, finance companies, payment providers and exchange houses, including a domain on compliance and audit. The Personal Data Protection Law is now fully enforceable, and the new Cybercrime Law of June 2026 replaced the 2011 law. Each of these needs someone who can test controls and stand behind the conclusion.",
            "Many teams do not have that person. In the IIA Oman chapter's 2022 pulse survey, 39% of in-house audit functions had no IT auditor. A two-day workshop will not fill that gap in a way an audit committee or regulator can rely on; a credential earned through a four-hour proctored exam and five years of verified experience can.",
            'The CISA is also portable. It is accredited by ANSI under ISO/IEC 17024 and recognised across the Gulf and beyond, so the effort stays with you whether your next role is in Muscat, Sohar, Duqm or another country.',
        ],
    },

    accreditation: {
        heading: 'GPC and *ISACA*: Our Accreditation',
        paragraph: "Global Professional Certifications is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA's standards. Learners in Oman join our live online classes, with recorded sessions, PPT notes and practice MCQs on our LMS.",
        whyItMatters: "Why it matters: an accredited provider is expected to teach to ISACA's current exam content outline, not to notes written for an older version. Ask any CISA training institute in Oman which outline its material follows and whether it is an ISACA ATO. Those two answers decide whether your weekends go on tested content.",
    },

    syllabus: {
        heading: 'What the *CISA Exam* Covers: Five Domains',
        intro: "ISACA's current exam content outline has applied since August 2024, and any CISA certification course Oman candidates choose should teach it. The weighting is each domain's share of the 150 questions:",
        parts: [
            {
                title: 'Domain 1 · Information Systems Auditing Process (18%)',
                bullets: [
                    'IS audit standards, guidelines and the ISACA code of ethics',
                    'Risk-based audit planning and types of controls',
                    'Testing, sampling and gathering audit evidence',
                    'Data analytics, reporting and audit quality assurance',
                ],
            },
            {
                title: 'Domain 2 · Governance and Management of IT (18%)',
                bullets: [
                    'Laws, regulations and industry standards affecting IT',
                    'IT strategy, policies and enterprise risk management',
                    'Privacy programmes, data governance and classification',
                    'Vendor management and IT performance monitoring',
                ],
            },
            {
                title: 'Domain 3 · Information Systems Acquisition, Development and Implementation (12%)',
                bullets: [
                    'Project governance, business cases and feasibility studies',
                    'Development methodologies and control design',
                    'Testing, configuration and release management',
                    'Migration, data conversion and post-implementation review',
                ],
            },
            {
                title: 'Domain 4 · Information Systems Operations and Business Resilience (26%)',
                bullets: [
                    'Asset, change, configuration and patch management',
                    'End-user computing, shadow IT and log management',
                    'Incident and problem management, service levels and databases',
                    'Business impact analysis, backup, continuity and disaster recovery',
                ],
            },
            {
                title: 'Domain 5 · Protection of Information Assets (26%)',
                bullets: [
                    'Security frameworks, identity and access management',
                    'Network, endpoint, cloud and mobile security',
                    'Encryption, PKI and data loss prevention',
                    'Security testing, monitoring, incident response and forensics',
                ],
            },
        ],
        cta: 'Join the Next CISA Batch',
        sources: [{ label: 'ISACA, CISA exam content outline', url: 'https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline' }],
    },

    preparation: {
        heading: '*CISA Exam Preparation* Oman: Six Habits for a Steady Plan',
        intro: 'Good CISA exam preparation Oman professionals can keep up is less about long weekends of cramming and more about a plan that survives year-end and regulator requests:',
        points: [
            { title: 'Register first, then choose the date', text: 'Registration gives you six months to sit the exam, and you can book from 48 hours after paying. Fix a date early and plan backwards from it.' },
            { title: 'Fit classes to a Friday–Saturday weekend', text: 'Our online CISA course Oman learners join runs live at weekends. Saturday is your day off; if a session falls on a Sunday workday, catch the recording that evening.' },
            { title: 'Give operations and security their due', text: 'Domains 4 and 5 carry 26% each. Auditors from finance usually need extra hours there; engineers usually need them on the audit process in Domain 1.' },
            { title: 'Answer as an auditor would', text: 'Each question has one best answer, usually the one about risk, evidence and independence rather than the most technical fix. Practise that habit from the start.' },
            { title: 'Tie each domain to Omani cases', text: 'Link topics to things you have seen: a CBO cyber framework gap, a PDPL consent review, a core banking migration. Scenario questions are easier to reason through.' },
            { title: 'Rehearse the real conditions', text: 'Sit timed mocks of 150 questions in four hours. If you plan to test remotely from home, run ISACA\'s device check early, as company laptops often block the software.' },
        ],
        cta: 'Plan My Study Schedule with an Advisor',
    },

    salary: {
        heading: 'IT Audit *Career Paths* in Oman',
        intro: 'Technology assurance roles in Oman concentrate in banking, telecoms, energy and government-owned groups. The IIA Oman 2022 survey found 39% of in-house audit functions had no IT auditor at all, which keeps the skill scarce:',
        table: {
            columns: ['Role', 'Where you find it in Oman', 'What the CISA adds'],
            rows: [
                ['IT Auditor', 'Banks, insurers and large in-house audit functions in Muscat', 'Proof you can plan and run IS audits without outside help'],
                ['Technology Risk or Cyber Assurance Consultant', 'Big 4 and regional advisory firms', 'The credential clients expect on IT audit and assurance engagements'],
                ['Information Security or GRC Manager', 'Financial institutions under the CBO cyber framework, telecoms and energy', 'An auditor\'s view of controls, evidence and third-party risk'],
                ['Data Protection Lead', 'Organisations processing personal data under the PDPL', 'Domain 2 coverage of privacy programmes and data governance'],
                ['Internal Audit Manager or Head of Internal Audit', 'Listed companies, banks and government-owned groups', 'Technology depth to pair with the CIA, or a CIA Challenge Exam route later'],
            ],
        },
        note: 'We have not quoted OMR salary figures. As of December 2026 no major recruiter publishes Oman-specific pay bands for IT audit roles, and crowd-sourced sites rest on small, inconsistent samples. Ask Muscat-based recruiters for current pay in your sector.',
        sources: [{ label: 'IIA Oman and Protiviti, Oman Pulse of Internal Audit Survey 2022', url: IIA_OMAN_PULSE_2022 }],
    },

    examStructure: {
        heading: 'How the *CISA Exam* Works',
        intro: 'You sit one computer-based exam. These are the rules worth planning around:',
        table: {
            columns: ['Feature', 'Details'],
            rows: [
                ['Questions', '150 multiple-choice, four options each, one best answer'],
                ['Time', '4 hours'],
                ['Scoring', 'Scaled 200–800; 450 or more passes'],
                ['Where', 'PSI test centre or remote online proctoring'],
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese (not Arabic)'],
                ['Eligibility window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Provisional result on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months, paying the full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt you wait 30 days before the second and 90 days before each of the third and fourth.',
            'Rescheduling is free up to 48 hours before your appointment; inside that window you sit the exam or lose the fee.',
            "Check PSI's scheduler for test-centre seats in Oman before you register. If none suit your dates, remote proctoring from a quiet room in Muscat or elsewhere in Oman is the usual alternative.",
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: 'Your *CISA Certification Cost* in Oman, in Rials',
        intro: 'ISACA has no Oman price list, so you pay its global USD fees. These are the CISA certification fees in Oman, converted at the pegged rate of OMR 0.3845 per dollar:',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ OMR 56) plus ISACA Muscat Chapter dues', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ OMR 221)', 'USD 760 (≈ OMR 292)'],
                ['Application processing fee (after passing)', 'USD 50 (≈ OMR 19)', 'USD 50 (≈ OMR 19)'],
                ['Exam and application total', 'USD 625 (≈ OMR 240) plus membership', 'USD 810 (≈ OMR 311)'],
                ['Annual maintenance fee', 'USD 45 (≈ OMR 17)', 'USD 85 (≈ OMR 33)'],
                ['Six-month eligibility extension', 'USD 75 (≈ OMR 29)', 'USD 75 (≈ OMR 29)'],
                ['GPC CISA course fees in Oman', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 (≈ OMR 71) on the exam and USD 40 a year on maintenance. The ISACA Muscat Chapter sets its own dues, shown when you join, so include them before deciding.',
            "We found no announced change to CISA exam fees for 2027. From 1 January 2027, ISACA's new CPE policy requires at least 90 of every 120 CPE hours to align with the exam domains.",
            'Exam registration fees are non-refundable, and taxes may be added to these amounts at checkout.',
        ],
        sources: [
            { label: 'ISACA, CISA certification (exam fees)', url: ISACA_CISA },
            { label: 'ISACA, How to get CISA certified', url: 'https://www.isaca.org/credentialing/cisa/get-cisa-certified' },
            { label: 'ISACA, Maintain your CISA', url: 'https://www.isaca.org/credentialing/cisa/maintain-cisa-certification' },
            { label: 'ISACA, Professional membership', url: 'https://www.isaca.org/membership/join-now' },
            { label: 'ISACA Muscat Chapter', url: 'https://engage.isaca.org/muscatchapter/home' },
        ],
    },

    comparison: {
        heading: 'CISA, CIA or IAP: *The Right Certification* for Your Career in Oman',
        intro: 'All three appear on Omani audit job ads, but they prove different things.',
        table: {
            columns: ['', 'CISA', 'CIA', 'IAP'],
            rows: [
                ['Issued by', 'ISACA', 'The IIA', 'The IIA'],
                ['What it proves', 'You can audit information systems, IT controls and security', 'You can audit any part of an organisation and lead a function', 'You know internal audit fundamentals'],
                ['Exams', 'One exam: 150 questions in 4 hours', 'Three parts, or one Challenge Exam for CISA and CA/CPA holders', 'One exam (CIA Part 1)'],
                ['Experience', '5 years in IS audit, control or security (up to 3 waivable)', '1–2 years, depending on your degree', 'None'],
                ['Typical candidate', 'IT auditors, cyber, technology risk and GRC staff', 'Auditors aiming for manager or head of internal audit', 'Graduates and people switching into audit'],
                ['Why it matters in Oman', 'CBO cyber framework, PDPL and a shortage of in-house IT auditors', 'FSA-aligned Global Internal Audit Standards in listed companies and banks', 'An affordable start that waives CIA Part 1'],
            ],
        },
        verdict: 'Choose the CISA if your audits revolve around systems, data, cyber controls and third-party technology. If you aim to lead a whole internal audit function, the CIA is more direct, and a CISA holder can later reach it through the Challenge Exam. New to audit? Start with the IAP.',
    },

    whyGpc: {
        heading: 'Why Learners Choose *GPC* for the CISA',
        points: [
            { title: 'An ISACA Accredited Training Organization', text: "ISACA recognises GPC as an ATO, reflecting CISA training aligned with ISACA's standards." },
            { title: 'Taught by a CISA holder', text: 'Arpit Garg (CA, CIA, CISA) leads the classes and has mentored 1,500+ professionals over 6+ years.' },
            { title: 'Live online from anywhere in Oman', text: 'Our CISA online training in Oman runs as weekend live classes, so Muscat, Sohar and Salalah learners join the same batch.' },
            { title: 'Recordings for busy weeks', text: 'Every session is recorded, with PPT notes and MCQs on our LMS for the weeks audit work runs late.' },
            { title: 'Frameworks you will audit against', text: 'Domains are taught through COBIT, ISO 27001, NIST and audit case studies, not only exam theory.' },
            { title: 'Help beyond the last class', text: 'Mock exam reviews and guidance on your ISACA experience application continue after the course ends.' },
        ],
    },

    enquiry: {
        heading: 'Ask About *CISA Training* in Oman',
        paragraph: 'Share your role and years of experience, and an advisor will send the next batch dates, the CISA course fees in Oman and a study plan for your CISA training in Oman.',
    },

    testimonials: {
        heading: 'Hear from Our *CISA Learners*',
        paragraph: 'IT auditors, risk and security professionals who prepared for the CISA with GPC.',
    },

    finalCta: {
        heading: 'Start Your *CISA Preparation* from Oman',
        paragraph: 'Get the batch calendar, the programme fee and a study plan that fits your Omani work week. One short call is enough to know whether the CISA is the right next step.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'What is the total CISA certification cost in Oman?',
            answer: "ISACA's exam and application fees total USD 810 (≈ OMR 311) for non-members, or USD 625 (≈ OMR 240) for members plus membership and Muscat Chapter dues. Add your training fee and any taxes at checkout to get your full CISA certification cost in Oman.",
        },
        {
            question: 'Which CISA certification fees in Oman continue after I pass?',
            answer: 'A one-time USD 50 application fee, then an annual maintenance fee of USD 45 for members or USD 85 for non-members. Confirm the current CISA certification fees in Oman on isaca.org before you register, as ISACA can change them.',
        },
        {
            question: 'How much are the CISA course fees in Oman at GPC?',
            answer: 'It depends on the batch you join. Our advisors share the current CISA course fees in Oman with exactly what is included: live classes, recordings, notes, MCQs and mentor support. Use the Get Started button to ask.',
        },
        {
            question: 'Can I sit the CISA exam from home in Oman?',
            answer: 'Yes. ISACA offers remote online proctoring as well as PSI test centres, so you can follow CISA online training in Oman and sit the exam from home, provided your device passes the compatibility check and your room meets the rules.',
        },
        {
            question: 'Is there an online CISA course Oman professionals can join at weekends?',
            answer: 'Yes. Our online CISA course Oman learners take runs as live weekend classes with recordings, so a session that falls on a Sunday workday can be watched the same evening.',
        },
        {
            question: 'Can I take the CISA exam in Arabic?',
            answer: 'No. The CISA is offered in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most candidates in Oman sit in English, so practise with English questions from day one.',
        },
        {
            question: 'Do I need five years of experience before the exam?',
            answer: 'No. You can pass first and apply within five years. Waivers can cover up to three years, and the rest must be IS audit, control, assurance or security work. Sound CISA exam preparation Oman candidates can trust includes checking this route early.',
        },
        {
            question: 'Is the CISA useful for Central Bank of Oman cyber compliance work?',
            answer: "Yes. The CBO's cybersecurity and resilience framework covers governance, compliance and audit, technology and third-party risk, which map closely to CISA Domains 2, 4 and 5. A CISA certification course Oman auditors take gives them the method to test those controls.",
        },
        {
            question: 'How long does CISA preparation usually take?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of steady study alongside full-time work. A CISA course in Oman delivered online lets you keep that pace without leaving your job.',
        },
        {
            question: 'How do I pick the best CISA training provider in Oman?',
            answer: "Whether you compare online providers or a CISA training institute in Oman with a classroom, check ISACA ATO status, teaching on the August 2024 outline, who leads the live classes, support between sessions and a clear split between ISACA fees and the provider's fee. Those checks matter more than any 'best CISA training provider in Oman' label.",
        },
    ],

    // Same schema as cisa-uae.ts (marketing brief), for Oman: online classes only (the
    // in-person Dubai cohort was dropped 2026-12-14). Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Oman from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Oman',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Oman',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Muscat',
            },
        ],
    },

    // Visible copy is fixed by marketing; see types.ts.
    briefExceptions: {
        rules: ['accreditation.paragraph'],
        reason: "The in-person Dubai cohort was dropped (2026-12-14). Its wording was removed and the visible copy cannot be rewritten, so this text is shorter than the brief asks.",
    },
};

export default cisaOman;
