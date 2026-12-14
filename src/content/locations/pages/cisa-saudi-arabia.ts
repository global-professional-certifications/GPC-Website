import type { LocationPageContent } from '../types';

/*
 * CISA course in Saudi Arabia.
 *
 * Facts checked 2026-12-04 against:
 *  - isaca.org and the ISACA Certification Exam Candidate Guide (© 2026), as
 *    for cisa-uae.ts: USD 575 member / USD 760 non-member exam fee, USD 50
 *    application fee, USD 45 / USD 85 maintenance fee, USD 145 Professional
 *    membership, 150 questions in 4 hours, 200–800 scale with 450 to pass,
 *    PSI test centres or remote proctoring, no Arabic exam, 6-month window and
 *    USD 75 extension, retake and reschedule rules, waivers up to 3 years,
 *    5-year apply window, CISA Associate, CPE 2027 policy, August 2024 outline.
 *  - engage.isaca.org/riyadh (ISACA Riyadh Chapter, established early 1995,
 *    750+ members; bylaws effective 1 Jan 2019 say the chapter charges no
 *    separate dues). Zawya press release, Sep 2025: ISACA collaboration with
 *    the National Data Management Office (NDMO) at SDAIA.
 *  - NCA: Essential Cybersecurity Controls ECC-2:2024 (replaced ECC-1:2018;
 *    periodic cybersecurity review and audit, including review independent of
 *    the cybersecurity function), Cloud Cybersecurity Controls CCC-2:2024
 *    (extension of the ECC for cloud providers and tenants), Non-CNI Private
 *    Sector Entities Cybersecurity Controls NCNICC-1:2025 (adopted
 *    28 Dec 2025; CMS legal update, Digital Policy Alert).
 *  - SAMA Rulebook, Cyber Security Framework (applies to all SAMA-regulated
 *    member organisations; compliance subject to periodic review and audit;
 *    s.3.2.5 independent, regular cyber security audits; s.2.3 minimum
 *    maturity level 3).
 *  - PDPL: in force 14 Sep 2023, fully enforceable 14 Sep 2024, overseen by
 *    SDAIA (Clyde & Co, March 2026; CMS).
 *  - Country facts reused from cia-saudi-arabia.ts: Friday–Saturday weekend,
 *    SAR pegged at 3.75, 15% VAT, ZATCA e-invoicing waves, CMA internal audit
 *    articles mandatory from 1 Jan 2024.
 *  - Salaries: Hays Saudi Arabia Salary Guide 2026 (Q4 2025 figures), rows
 *    already verified for cia-saudi-arabia.ts. Hays' technology table could
 *    not be checked first-hand, so no cyber or IT audit row is quoted.
 * Not claimed: a named PSI test centre in Saudi Arabia (not verified), any GPC
 * office or classroom in Saudi Arabia, any Saudi learner. GPC claims (ISACA
 * ATO, weekend live classes, LMS, Arpit Garg CA CIA
 * CISA, 1,500+ professionals, 2–3 months typical study time) come from
 * content already on this site (see cisa-uae.ts).
 */

const ISACA_CISA = 'https://www.isaca.org/credentialing/cisa';
const ISACA_GUIDE = 'https://www.isaca.org/credentialing/-/media/fa494652c5f149289af38cef18328650.ashx';
const HAYS_KSA_2026 = 'https://www.hays.ae/documents/d/hays-salary-guide-ae/hays-saudi-arabia-salary-guide-2026';

const cisaSaudiArabia: LocationPageContent = {
    slug: 'certified-information-systems-auditor-cisa-saudi-arabia',
    course: 'cisa',
    country: 'Saudi Arabia',
    countryCode: 'sa',

    seo: {
        title: 'CISA Course in Saudi Arabia | CISA Training, Fees in SAR | GPC',
        description: 'CISA course in Saudi Arabia for IT auditors working under NCA, SAMA and PDPL rules: live online CISA training from an ISACA ATO, ISACA fees in SAR, eligibility and exam guidance.',
        keywords: [
            'CISA course in Saudi Arabia',
            'CISA training in Saudi Arabia',
            'CISA certification course Saudi Arabia',
            'CISA exam preparation Saudi Arabia',
            'CISA training institute in Saudi Arabia',
            'CISA certification fees in Saudi Arabia',
            'Best CISA training provider in Saudi Arabia',
            'CISA course fees in Saudi Arabia',
            'CISA online training in Saudi Arabia',
            'CISA certification cost in Saudi Arabia',
            'Online CISA course Saudi Arabia',
        ],
    },

    hero: {
        h1: '*CISA Course in Saudi Arabia* for Auditors of NCA-Regulated Systems',
        intro: 'NCA controls, the SAMA Cyber Security Framework and an enforceable PDPL all ask the same thing: who checked that the controls work? Our CISA course in Saudi Arabia trains you to answer it, with live weekend classes online and recordings, all five ISACA domains taught by a CISA-qualified mentor, and the option to sit the exam at a PSI centre or from home.',
        cta: 'Speak to a CISA Advisor',
    },

    whatIs: {
        heading: 'Overview of the *CISA certification*',
        paragraph: "The Certified Information Systems Auditor (CISA) is ISACA's certification for people who audit, control and assure IT systems, granted after one exam and verified experience.",
    },

    fit: {
        heading: 'Is the *CISA* Right for You in the Saudi Arabia?',
        intro: 'CISA training in Saudi Arabia repays the effort fastest when your work already touches one of the Kingdom’s technology rulebooks. It is a strong fit if:',
        bullets: [
            'You work in a bank, finance company or insurer covered by the SAMA Cyber Security Framework, where compliance is subject to periodic review and audit and SAMA expects at least maturity level 3.',
            'You support a government entity or critical operator that reports against the NCA’s Essential Cybersecurity Controls (ECC-2:2024), or the cloud controls (CCC-2:2024) after a migration.',
            'You are in a private company now looking at the NCA’s controls for non-critical private-sector entities, adopted in December 2025, and someone has to assess the gaps.',
            'You handle privacy or data governance, where the PDPL has been fully enforceable since September 2024 and SDAIA expects evidence, not policies alone.',
            'You test IT general controls or system implementations for a Big 4 or mid-tier firm in Riyadh, Jeddah or Al Khobar, including ZATCA e-invoicing integrations.',
            'You already hold the CIA, SOCPA or ACCA and keep being asked to review access rights, change management or interfaces you were never trained to audit.',
            'It is probably not your first step if you have no audit, control or security experience at all. You can sit the exam early, but certification needs five years of relevant work.',
        ],
        cta: 'Check If the CISA Suits Me',
    },

    eligibility: {
        heading: '*CISA Eligibility* in Saudi Arabia',
        intro: 'Anyone may sit the exam. ISACA applies one worldwide standard, so Saudi candidates meet the same experience and ethics rules.',
        table: {
            columns: ['Your background', 'ISACA requirement', 'Practical route'],
            rows: [
                ['5+ years in IS audit, control, assurance or security', 'Experience earned within the 10 years before you apply', 'Pass the exam, then submit your application'],
                ['IT auditor, GRC or cyber analyst with 2–4 years', 'Up to 3 years may be covered by ISACA waivers', 'Sit the exam now and confirm your waivers with ISACA'],
                ['Graduate or newcomer to IT audit', 'Pass, then gain experience and apply within 5 years', 'Exam first; ISACA members can hold the CISA Associate meanwhile'],
                ['CIA, SOCPA or ACCA holder moving into IT audit', 'The same 5-year rule; ISACA judges what counts as IS work', 'Exam, then document your system-related audit work'],
                ['Every applicant', 'USD 50 application fee after passing', 'Accept the Code of Professional Ethics and the CPE policy'],
            ],
        },
        note: 'Waivers are granted only after ISACA reviews your documents, so do not plan around one until it is confirmed. Once certified, you report at least 20 CPE hours a year and 120 over three years, and pay an annual maintenance fee.',
    },

    whyNotGeneric: {
        heading: 'Difference Between Any Generic Course Vs *CISA Course*',
        paragraphs: [
            'Saudi regulators now expect technology controls to be tested, not just documented. The SAMA framework calls for independent, regular cyber security audits performed to generally accepted auditing standards, and the NCA’s ECC requires cybersecurity controls to be reviewed and audited periodically, including by people outside the cybersecurity function. That work needs auditors, not only engineers.',
            'A product certificate proves you can configure one tool, and a two-day workshop proves you attended. The CISA proves you can plan a risk-based audit, collect evidence, assess governance and resilience, and report findings, tested in a four-hour proctored exam and backed by five years of verified experience.',
            'It is also recognised well beyond the Kingdom. The CISA is accredited by ANSI under ISO/IEC 17024, and ISACA’s own links in Saudi Arabia run from the Riyadh Chapter, founded in 1995, to a 2025 collaboration with the National Data Management Office at SDAIA.',
        ],
    },

    accreditation: {
        heading: 'Our Standing with *ISACA*',
        paragraph: 'GPC is an ISACA Accredited Training Organization (ATO), recognised for CISA training aligned with ISACA’s standards. Saudi learners join our live weekend classes online and keep recorded sessions, PPT notes and practice MCQs on our LMS.',
        whyItMatters: 'Why it matters: an accredited provider is expected to keep its teaching in step with ISACA, which sets the exam. Before you sign up with any CISA training institute in Saudi Arabia, ask whether it is an ATO and which content outline it teaches; the answer tells you whether your evenings go on tested material or on old notes.',
    },

    syllabus: {
        heading: 'What the *CISA Exam* Covers: Five Domains',
        intro: 'ISACA’s current content outline has applied since August 2024, so a CISA certification course Saudi Arabia candidates pick should be built on it. The percentages are each domain’s share of the exam:',
        parts: [
            {
                title: 'Domain 1: Information Systems Auditing Process (18%)',
                bullets: [
                    'Audit standards, guidelines and the ISACA code of ethics',
                    'Risk-based audit planning and control types',
                    'Testing, sampling and gathering audit evidence',
                    'Data analytics, reporting and audit quality assurance',
                ],
            },
            {
                title: 'Domain 2: Governance and Management of IT (18%)',
                bullets: [
                    'Laws, regulations and industry standards that shape IT',
                    'IT strategy, policies and enterprise risk management',
                    'Privacy programmes, data governance and classification',
                    'Vendor management and performance monitoring',
                ],
            },
            {
                title: 'Domain 3: Information Systems Acquisition, Development and Implementation (12%)',
                bullets: [
                    'Project governance, business cases and feasibility studies',
                    'Development methodologies and control design',
                    'Testing, configuration and release management',
                    'Data migration, conversion and post-implementation review',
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
                    'Security frameworks, identity and access management',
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
        heading: '*CISA Exam Preparation* Saudi Arabia: A Six-Part Plan',
        intro: 'Most candidates who stall do so because project deadlines take over. This approach to CISA exam preparation Saudi Arabia professionals can keep is built around a demanding working week:',
        points: [
            { title: 'Plan around Friday and Saturday', text: 'The Saudi weekend is Friday–Saturday. Our online CISA course Saudi Arabia learners join runs live at weekends with recordings, so ask how batch timings fall for you and keep weekday evenings for MCQs.' },
            { title: 'Pay, then pick a date', text: 'Registration gives you six months to sit the exam, and you can book from 48 hours after paying. Choose your date first and work backwards around audit fieldwork and year-end.' },
            { title: 'Spend time where the marks are', text: 'Domains 4 and 5 are worth 26% each. Finance auditors should give extra hours to operations and security; security engineers should do the same for the audit process.' },
            { title: 'Answer as the auditor', text: 'Each question has one best answer. Train yourself to pick what an independent auditor would do, which usually concerns risk and evidence, not the most technical fix.' },
            { title: 'Use the controls you know', text: 'Link domains to frameworks you meet at work: an ECC review, a SAMA maturity self-assessment, a PDPL data inventory or an e-invoicing go-live. Scenarios become familiar.' },
            { title: 'Prepare in English', text: 'The CISA is not offered in Arabic, so practise with English questions from day one and sit full timed mocks of 150 questions in four hours.' },
        ],
        cta: 'Plan My CISA Preparation',
    },

    salary: {
        heading: 'Audit, Risk and Compliance *Pay* in Saudi Arabia',
        intro: 'The CISA often leads from technical audit work towards audit, risk and compliance leadership. The Hays Saudi Arabia Salary Guide 2026 gives these monthly packages for that path:',
        table: {
            columns: ['Role', 'Hays sector table', 'Monthly range (SAR)', 'Most common (SAR)'],
            rows: [
                ['Audit Manager', 'Accountancy & finance', '30,000 – 45,000', '40,000'],
                ['Head of Internal Audit', 'Accountancy & finance', '50,000 – 75,000', '60,000'],
                ['Head of Risk', 'Banking & financial services', '55,000 – 80,000', '65,000'],
                ['Head of Compliance', 'Banking & financial services', '55,000 – 85,000', '75,000'],
            ],
        },
        note: 'Figures are total fixed monthly packages in SAR as of Q4 2025, excluding bonuses. We have not quoted technology or cyber salaries because we could not check them against the Hays guide itself, and Hays does not isolate a CISA premium.',
        sources: [{ label: 'Hays, Saudi Arabia Salary Guide 2026', url: HAYS_KSA_2026 }],
    },

    examStructure: {
        heading: 'How the *CISA Exam* Works',
        intro: 'There is one computer-based exam. These are the rules worth knowing before you register:',
        table: {
            columns: ['Item', 'Detail'],
            rows: [
                ['Questions', '150 multiple-choice, four options each, one best answer'],
                ['Time allowed', '4 hours'],
                ['Pass mark', '450 on a scaled score of 200–800'],
                ['Where', 'A PSI test centre or remote online proctoring'],
                ['Languages', 'English, Spanish, Simplified Chinese, French, German, Korean and Japanese; not Arabic'],
                ['Eligibility window', '6 months from registration; one 6-month extension for USD 75'],
                ['Results', 'Preliminary result on screen; official score within ten working days'],
                ['Retakes', 'Up to 4 attempts in a rolling 12 months, full fee each time'],
            ],
        },
        notes: [
            'After a failed attempt, wait 30 days before the second try and 90 days before the third and fourth.',
            'You can reschedule free of charge up to 48 hours before the appointment; inside that window you must sit or lose the fee.',
            'Use PSI’s scheduler to check which test centres currently serve Saudi Arabia. Remote proctoring needs a private room and a device that passes ISACA’s compatibility check.',
        ],
        sources: [
            { label: 'ISACA, CISA certification', url: ISACA_CISA },
            { label: 'ISACA, Certification Exam Candidate Guide (2026)', url: ISACA_GUIDE },
        ],
    },

    cost: {
        heading: 'Adding Up the *CISA Certification Cost* in Saudi Arabia',
        intro: 'ISACA prices in US dollars, and with the riyal pegged at 3.75 the CISA certification fees in Saudi Arabia convert predictably:',
        table: {
            columns: ['Fee', 'ISACA member', 'Non-member'],
            rows: [
                ['ISACA Professional membership (per year)', 'USD 145 (≈ SAR 544)', 'Not applicable'],
                ['CISA exam registration', 'USD 575 (≈ SAR 2,156)', 'USD 760 (≈ SAR 2,850)'],
                ['Application fee (after passing)', 'USD 50 (≈ SAR 188)', 'USD 50 (≈ SAR 188)'],
                ['Exam and application together', 'USD 625 (≈ SAR 2,344) plus membership', 'USD 810 (≈ SAR 3,038)'],
                ['Annual maintenance fee', 'USD 45 (≈ SAR 169)', 'USD 85 (≈ SAR 319)'],
                ['Six-month eligibility extension', 'USD 75 (≈ SAR 281)', 'USD 75 (≈ SAR 281)'],
                ['GPC CISA course fees in Saudi Arabia', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership saves USD 185 on the exam and USD 40 a year on maintenance. The ISACA Riyadh Chapter’s bylaws say it charges no separate chapter dues; confirm when you join.',
            'We found no announced change to CISA exam fees for 2027. From 1 January 2027, at least 90 of every 120 CPE hours must align with the exam domains.',
            'Exam fees are non-refundable. Saudi VAT is 15%, so check whether tax is added at checkout.',
        ],
        sources: [
            { label: 'ISACA, CISA certification (exam fees)', url: ISACA_CISA },
            { label: 'ISACA, How to get CISA certified', url: 'https://www.isaca.org/credentialing/cisa/get-cisa-certified' },
            { label: 'ISACA, Maintain your CISA', url: 'https://www.isaca.org/credentialing/cisa/maintain-cisa-certification' },
            { label: 'ISACA Riyadh Chapter, about and bylaws', url: 'https://engage.isaca.org/riyadh/aboutchapter/about' },
            { label: 'ISACA, CPE policy changes for 2027', url: 'https://www.isaca.org/credentialing/cpe-2027' },
        ],
    },

    comparison: {
        heading: 'CISA, CIA or IAP: Which Fits *Saudi IT and Audit Careers*?',
        intro: 'All three are respected, but they suit different kinds of work.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it proves', 'You can audit governance, risk and control across the organisation', 'You can audit IT systems, controls and security', 'You know the foundations of internal audit'],
                ['Exams', '3 parts (or 1 Challenge Exam)', '1 exam, 150 questions in 4 hours', '1 exam'],
                ['Experience', '1–2 years, depending on your degree', '5 years in IS audit, control or security (up to 3 waivable)', 'None'],
                ['Exam in Arabic', 'Yes', 'No', 'Yes'],
                ['Saudi demand', 'CMA-listed companies, SAMA-regulated banks, government audit units', 'SAMA CSF, NCA ECC and CCC, PDPL and digital programmes', 'Graduate and trainee audit roles'],
            ],
        },
        verdict: 'Pick the CISA if your audits revolve around systems, data, cyber controls and resilience. Pick the CIA if you want to lead a whole internal audit unit; many senior auditors in Saudi banks hold both. Pick the IAP if you are starting out.',
    },

    whyGpc: {
        heading: 'What *Global Professional Certifications* Gives You',
        points: [
            { title: 'An ISACA Accredited Training Organization', text: 'ISACA recognises GPC as an ATO, so our CISA teaching is aligned with ISACA’s standards.' },
            { title: 'Taught by a CISA holder', text: 'Arpit Garg (CA, CIA, CISA) leads the live classes and has mentored 1,500+ professionals over 6+ years.' },
            { title: 'Weekend classes, recorded', text: 'Our CISA online training in Saudi Arabia runs live at weekends, and recordings cover the weeks when a go-live or regulator visit gets in the way.' },
            { title: 'Everything on one LMS', text: 'Recorded sessions, PPT notes and practice MCQs sit on our LMS, so you can revise between classes.' },
            { title: 'Frameworks you will recognise', text: 'Lessons connect the domains to COBIT, ISO 27001, NIST and real audit cases, which makes NCA and SAMA control sets easier to read.' },
            { title: 'Help beyond the exam', text: 'Our mentor reviews your mock results and guides your ISACA experience application after you pass.' },
        ],
    },

    enquiry: {
        heading: 'Ask About *CISA Training* in Saudi Arabia',
        paragraph: 'Share your role and years of experience, and we will send the next batch dates, the programme fee and a realistic plan for CISA training in Saudi Arabia.',
    },

    testimonials: {
        heading: 'What Our *CISA Learners* Say',
        paragraph: 'IT audit, risk and security professionals across the Gulf on preparing with GPC.',
    },

    finalCta: {
        heading: 'Begin Your *CISA Journey* from Saudi Arabia',
        paragraph: 'Get the batch calendar, our programme fee and a study plan that fits a Sunday to Thursday week. One call with an advisor tells you if the CISA is your next step.',
        cta: 'Get My CISA Study Plan',
    },

    faqs: [
        {
            question: 'What is the total CISA certification cost in Saudi Arabia?',
            answer: 'Paid to ISACA, the exam and application come to USD 810 (≈ SAR 3,038) for non-members, or USD 625 (≈ SAR 2,344) for members plus USD 145 a year in membership. Add your training fee and any VAT to get your full CISA certification cost in Saudi Arabia.',
        },
        {
            question: 'Which CISA certification fees in Saudi Arabia continue after I pass?',
            answer: 'Only the annual maintenance fee: USD 45 for members or USD 85 for non-members, alongside your CPE hours. The one-time USD 50 application fee is paid once. Confirm current CISA certification fees in Saudi Arabia on isaca.org before you register.',
        },
        {
            question: 'What are the CISA course fees in Saudi Arabia with GPC?',
            answer: 'The fee depends on the batch you join. Our advisors send the current CISA course fees in Saudi Arabia with a clear list of what is included; use the Get Started button to ask.',
        },
        {
            question: 'Can I sit the CISA exam from home in Saudi Arabia?',
            answer: 'Yes. ISACA offers remote online proctoring as well as PSI test centres, so you can study through CISA online training in Saudi Arabia and take the exam at home, provided your device and room meet ISACA’s proctoring rules.',
        },
        {
            question: 'Is there an online CISA course Saudi Arabia professionals can follow at weekends?',
            answer: 'Yes. The online CISA course Saudi Arabia learners join with GPC runs as live weekend classes with recordings, which suits the Friday–Saturday weekend. Ask your advisor how the timings line up with your week.',
        },
        {
            question: 'Can I take the CISA exam in Arabic?',
            answer: 'No. ISACA offers the CISA in English, Spanish, Simplified Chinese, French, German, Korean and Japanese. Most Saudi candidates sit in English, so practise with English questions from the start.',
        },
        {
            question: 'How does the CISA help with NCA and SAMA requirements?',
            answer: 'Both expect technology controls to be reviewed and audited, by people independent of those who run them. The CISA trains you to plan that audit, test the evidence and report, which is why sound CISA exam preparation Saudi Arabia auditors follow links each domain to ECC and SAMA CSF controls.',
        },
        {
            question: 'How long does CISA preparation usually take?',
            answer: 'Most of our learners clear the exam after 2 to 3 months of steady study alongside full-time work. After passing you have five years to apply, which leaves time to complete the experience requirement.',
        },
        {
            question: 'Should I take the CISA or the CIA in Saudi Arabia?',
            answer: 'If you audit systems, cyber security and data, take the CISA. If your work covers governance, operations and compliance across the business, the CIA fits better. A CISA certification course Saudi Arabia auditors take often sits well alongside a CIA.',
        },
        {
            question: 'How do I choose the best CISA training provider in Saudi Arabia?',
            answer: "Whether you compare online programmes or a classroom CISA training institute in Saudi Arabia, check ISACA ATO status, teaching on the August 2024 outline, who leads the live classes, support between sessions and a clear split of ISACA and provider fees. That says more than any claim to be the best CISA training provider in Saudi Arabia, and it should guide any CISA course in Saudi Arabia you consider.",
        },
    ],

    // Same schema as cisa-uae.ts (marketing brief), for Saudi Arabia: online classes only (the
    // in-person Dubai cohort was dropped 2026-12-14). Add batch dates and class times once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-14',
        courseDescription: 'CISA course in Saudi Arabia from an ISACA Accredited Training Organization: live weekend classes online, all five ISACA domains taught by a CISA-qualified mentor, with support to plan your exam.',
        audience: 'IT auditors, technology risk, cyber security and GRC professionals in Saudi Arabia',
        prerequisites: 'None to sit the exam. CISA certification requires 5 years of relevant IS audit, control, assurance or security experience, of which up to 3 years can be waived.',
        instances: [
            {
                key: 'online',
                name: 'CISA Online Live Weekend Batch for Saudi Arabia',
                description: 'Live weekend classes online with recorded sessions, PPT notes and practice MCQs on the GPC LMS.',
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Riyadh',
            },
        ],
    },

    // Visible copy is fixed by marketing; see types.ts.
    briefExceptions: {
        rules: ['accreditation.paragraph'],
        reason: "The in-person Dubai cohort was dropped (2026-12-14). Its wording was removed and the visible copy cannot be rewritten, so this text is shorter than the brief asks.",
    },
};

export default cisaSaudiArabia;
