import type { LocationPageContent } from '../types';

/*
 * CIA course in Oman.
 *
 * Facts checked 2026-12-03 against:
 * - theiia.org: CIA page (eligibility, exam format, 180-day registrations,
 *   Arabic 2025-syllabus switch on 28 Dec 2026, Challenge Exam), certification
 *   pricing and 2027 pricing pages, IIA Oman chapter page (founded 2003,
 *   USD 60 dues), IIA Oman / Protiviti "Oman Pulse of Internal Audit Survey 2022".
 * - pearsonvue.com: IIA page (test-centre delivery) and GCC VAT FAQ (Oman VAT
 *   applies to test-takers from 16 Apr 2021).
 * - FSA (formerly CMA): Royal Decree 20/2024 (Trowers, Al Tamimi); FSA Circular
 *   No. 8 of 2024 on the Global Internal Audit Standards, compliance by
 *   9 Jan 2025 (KPMG Oman); Code of Corporate Governance for Public Listed
 *   Companies 2016, Tenth Principle (ECGI copy).
 * - Banking Law RD 2/2025 and CBO Circular IB 13 (Islamic window conversion:
 *   roadmaps by 31 Dec 2026, standalone banks by 31 Dec 2030) via CMS.
 * - Personal income tax from 1 Jan 2028, RD 56/2025 (EY, KPMG).
 * - Friday–Saturday weekend since 2013 (The National). OMR peg 0.3845.
 * GPC claims (mentor, 1,500+ learners, Saturday–Sunday batches, recordings,
 * 24/7 LMS, 1000+ MCQs, learners in Dubai and Bahrain) come from content
 * already published on this site. No Oman learners or Oman office are claimed.
 *
 * Salary: no recruiter (Cooper Fitch, Hays, Michael Page, Robert Half) publishes
 * Oman internal audit pay bands as of this date, and aggregator figures rest on
 * tiny samples, so the salary table deliberately quotes no OMR figures.
 * Pearson VUE IIA seat availability in Muscat could not be confirmed: phrased
 * as "check the locator".
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const IIA_OMAN_PULSE_2022 = 'https://www.theiia.org/globalassets/site/chapters/international/oman/iia-oman---pulse-survey-2022-fv.pdf';
// OMR figures below use the peg of OMR 0.3845 per USD, rounded to the nearest rial.

const ciaOman: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-oman',
    course: 'cia',
    country: 'Oman',
    countryCode: 'om',

    seo: {
        title: 'CIA Course in Oman | Live Online CIA Training & Fees in OMR | GPC',
        description: 'CIA course in Oman for auditors in lean teams: live online CIA training, Gleim 2025 syllabus, IIA fees in OMR, VAT, Arabic exam dates and Muscat test-centre tips.',
        keywords: [
            'CIA course in Oman',
            'CIA training in Oman',
            'CIA certification course Oman',
            'CIA exam preparation Oman',
            'CIA training institute in Oman',
            'CIA certification fees in Oman',
            'Best CIA training provider in Oman',
            'CIA course fees in Oman',
            'CIA online training in Oman',
            'CIA certification cost in Oman',
            'Online CIA course Oman',
        ],
    },

    hero: {
        h1: '*CIA Course in Oman* for Auditors Who Wear Many Hats',
        intro: 'In many Omani companies the internal audit team is two or three people covering finance, operations, IT and fraud at once. Our CIA course in Oman is built for that reality: live online classes on Saturdays and Sundays, recordings for the sessions you miss, Gleim material on the 2025 syllabus and a mentor who turns the Global Standards into fieldwork.',
        cta: 'Speak to a CIA Advisor',
    },

    whatIs: {
        heading: '*CIA Certification* Explained',
        paragraph: "The Certified Internal Auditor (CIA) is The Institute of Internal Auditors' global credential, earned through three exams on audit fundamentals, engagements and leading a function.",
    },

    fit: {
        heading: 'Who Gets the Most from the *CIA* in Oman',
        intro: 'CIA training in Oman is a real commitment of evenings and weekends, so it helps to know whether your role is one where the credential changes things. It usually does if:',
        bullets: [
            'You are one of a small in-house audit team in Muscat or Sohar and have to audit procurement on Monday and IT access on Thursday, with nobody to hand the unfamiliar areas to.',
            'You work for a company listed on the Muscat Stock Exchange, where the audit committee must review the internal audit system and meet the internal auditors separately at least once a year.',
            'Your organisation was asked by the Financial Services Authority (formerly the Capital Market Authority) to align with the Global Internal Audit Standards, and you were handed the gap assessment.',
            'You audit a bank or an Islamic window that must move to a standalone Islamic subsidiary by 2030, and the transition is already on next year\'s audit plan.',
            'You are in finance or tax at an oil and gas, logistics or government-owned company and keep being asked to test VAT, payroll or contract controls you never formally learned to audit.',
            'You are an Omani professional being developed for a head-of-department role and want a credential that signals audit leadership, not only accounting.',
            'If you have just graduated and have no audit experience yet, start with the IAP instead. It counts towards the CIA later and waives Part 1.',
        ],
        cta: 'Ask Whether the CIA Fits My Role',
    },

    eligibility: {
        heading: '*CIA Eligibility* for Candidates in Oman',
        intro: "Omani and expatriate candidates follow The IIA's global rulebook: qualify through a degree plus audit experience, an accountancy credential or the IAP.",
        table: {
            columns: ['If you are…', 'What The IIA asks for', 'Exams you sit'],
            rows: [
                ["A master's graduate", 'Proof of degree, photo ID and 1 year of internal audit or related work', 'Parts 1, 2 and 3'],
                ["A bachelor's graduate", 'Proof of degree, photo ID and 2 years of internal audit or related work', 'Parts 1, 2 and 3'],
                ['An active IAP holder', 'Experience in line with your education (5 years if you have no degree)', 'Parts 2 and 3 only, as Part 1 is waived'],
                ['A diploma holder, school leaver or student', 'Pass the IAP within 2 years of applying', 'The IAP first, then the CIA'],
                ['An ACCA member', 'Education and experience requirements waived', 'Parts 1, 2 and 3'],
                ['A licensed US CPA', 'Education waived, experience still needed', 'Parts 1, 2 and 3'],
                ['A qualified CA/CPA or a CISA holder', 'Challenge Exam eligibility', 'One Challenge Exam in place of the three parts'],
            ],
        },
        note: 'Experience in external audit, risk, compliance, quality assurance or internal control usually counts as related work. Your programme window is 3 years from the date The IIA accepts your application, and a good CIA certification course Oman candidates join should confirm your route before you pay.',
    },

    whyNotGeneric: {
        heading: 'Importance of *CIA Certification* over Any Generic Internal Audit Course',
        paragraphs: [
            "Oman's governance rules now name the internal audit standard to follow. In May 2024 the Financial Services Authority issued Circular No. 8, asking internal audit functions and audit committees to comply with The IIA's Global Internal Audit Standards by 9 January 2025. Those are exactly the Standards the CIA examines, so a short workshop on audit techniques cannot show the same thing.",
            "Small teams make the gap more obvious. In the IIA Oman chapter's 2022 pulse survey, a third of in-house audit functions had just one to three people and 39% had no IT auditor. When you are the whole department, you need the breadth the CIA covers, from governance and fraud to quality assurance and reporting to the board.",
            'And the credential is yours, not your employer\'s. Whether your next move is from a Ruwi head office to a Duqm project company or out of Oman altogether, the CIA is recognised wherever The IIA operates.',
        ],
    },

    accreditation: {
        heading: 'Our Link to *The IIA* and Gleim',
        paragraph: 'GPC is an IIA India Authorized Learning Partner, and every CIA batch is taught from Gleim CIA Review on the 2025 syllabus, the version built on the Global Internal Audit Standards. That matters in Oman because the FSA asked internal audit functions to adopt those same Standards from January 2025, so what you study is what audit committees now expect.',
        whyItMatters: "Why this matters to you: a partner of The IIA is expected to teach to the current exam, and Gleim's question bank is written in the style you meet on test day. Ask any CIA training institute in Oman, online or in a classroom, which syllabus version its material follows. If the answer is not 2025, part of your study time is going to topics the exam no longer tests.",
    },

    syllabus: {
        heading: '*CIA Syllabus*: Three Exams, Eleven Domains',
        intro: 'English-language exams have followed the 2025 syllabus since 28 May 2025, and Arabic exams switch on 28 December 2026. Any CIA certification course Oman candidates sign up for should now teach this version. The percentage is the share of each exam a domain carries:',
        parts: [
            {
                title: 'Part 1 · Internal Audit Fundamentals',
                bullets: [
                    '35% · Foundations of Internal Auditing',
                    '20% · Ethics and Professionalism',
                    '30% · Governance, Risk Management and Control',
                    '15% · Fraud Risks',
                ],
            },
            {
                title: 'Part 2 · Internal Audit Engagement',
                bullets: [
                    '50% · Engagement Planning',
                    '40% · Information Gathering, Analysis and Evaluation',
                    '10% · Engagement Supervision and Communication',
                ],
            },
            {
                title: 'Part 3 · Internal Audit Function',
                bullets: [
                    '25% · Internal Audit Operations',
                    '15% · Internal Audit Plan',
                    '15% · Quality of the Internal Audit Function',
                    '45% · Engagement Results and Monitoring',
                ],
            },
        ],
        cta: 'Reserve a Seat in the Next Batch',
        sources: [{ label: 'The IIA, CIA exam syllabus (2025)', url: 'https://www.theiia.org/cia2025' }],
    },

    preparation: {
        heading: '*CIA Exam Preparation* Oman: A Plan That Fits a Friday–Saturday Weekend',
        intro: 'Most CIA exam preparation Oman candidates do happens around a full-time job. These six choices decide whether the plan holds:',
        points: [
            { title: 'Pick your exam language now', text: 'The Arabic exam moves to the 2025 syllabus on 28 December 2026, matching English. From then on, every CIA candidate studies one syllabus, so make sure any second-hand notes you inherit are not from the 2019 version.' },
            { title: 'Work with the Omani weekend, not against it', text: 'Our online CIA course Oman learners join runs live on Saturdays and Sundays. Saturday falls on your weekend; Sunday is a working day in Oman, so plan to join after work or watch the recording that evening.' },
            { title: 'Use Part 1 as your Standards refresher', text: 'Part 1 covers the mandate, ethics and governance behind the Global Internal Audit Standards. If your team is still closing gaps from the FSA circular, your study and your day job will overlap.' },
            { title: 'Book around your audit calendar', text: 'An exam registration lasts 180 days. Schedule each part for a quieter month, away from year-end fieldwork and audit committee reporting, and count back from that date.' },
            { title: 'Drill questions under time pressure', text: 'Part 1 gives you 150 minutes for 125 questions; Parts 2 and 3 give 120 minutes for 100. Timed sets from the Gleim bank and our 1000+ MCQs build that pace before test day.' },
            { title: 'Keep a casebook of Omani examples', text: 'Write one local example per topic: a VAT input-tax claim, an audit committee minute, a related-party contract, an Islamic window separating its books. Scenario questions are easier when you have seen the situation.' },
        ],
        cta: 'Build My Study Plan with an Advisor',
    },

    salary: {
        heading: '*CIA Opportunities* in Oman',
        intro: 'Internal audit careers in Oman are concentrated in sectors where governance rules require a dedicated function. The IIA Oman 2022 survey found most heads of internal audit work in banking and financial institutions, followed by oil and gas and manufacturing, and the CIA was the certification they held most often (45%).',
        table: {
            columns: ['Role', 'Where you will find it in Oman', 'What the CIA adds'],
            rows: [
                ['Internal Auditor / Senior Internal Auditor', 'Banks, insurers, listed companies and government-owned groups in Muscat', 'Proof you can plan and run engagements to the Global Standards without close supervision'],
                ['Internal Audit Manager', 'Larger in-house functions, often in banking, energy and logistics', 'The quality-assurance and audit-plan knowledge tested in Part 3'],
                ['Head of Internal Audit / Chief Audit Executive', 'Reports to the audit committee in listed companies and banks', 'The credential most commonly held by Omani audit heads in the IIA Oman survey'],
                ['IT Auditor', 'Banks and digital-heavy firms; 39% of surveyed functions had none in-house', 'A governance base to pair with a CISA if you specialise in technology risk'],
                ['Risk or Compliance Manager', 'Financial institutions supervised by the CBO or the FSA', 'A clear view of the three-lines model and how assurance is coordinated'],
            ],
        },
        note: 'We have not quoted OMR salary figures. As of December 2026 no major recruiter publishes Oman-specific pay bands for internal audit roles, and crowd-sourced sites rely on very small samples. For current pay, ask Muscat-based recruiters about the specific role and sector.',
        sources: [{ label: 'IIA Oman and Protiviti, Oman Pulse of Internal Audit Survey 2022', url: IIA_OMAN_PULSE_2022 }],
    },

    examStructure: {
        heading: 'How the *CIA Exam* Is Set Up',
        intro: 'Each part is a separate computer-based exam of multiple-choice questions. You choose the order.',
        table: {
            columns: ['Exam', 'Number of questions', 'Time allowed', 'Score needed to pass'],
            rows: [
                ['Part 1: Internal Audit Fundamentals', '125', '2 hours 30 minutes', '600 (scale of 250–750)'],
                ['Part 2: Internal Audit Engagement', '100', '2 hours', '600 (scale of 250–750)'],
                ['Part 3: Internal Audit Function', '100', '2 hours', '600 (scale of 250–750)'],
            ],
        },
        notes: [
            'All parts must be passed within 3 years of your application being accepted. Each exam registration expires after 180 days or at the end of your programme, whichever comes first.',
            'A failed part can be retaken after a 30-day wait, and official results arrive by email within three weeks.',
            'The CIA is delivered at Pearson VUE test centres. Use the Pearson VUE locator for The IIA to see whether a Muscat seat is available on your dates before you register; if not, plan for travel to a centre elsewhere in the Gulf.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/us/en/iia.html' },
        ],
    },

    cost: {
        heading: 'Your *CIA Certification Cost* in Oman, in Rials',
        intro: 'Oman is not on The IIA\'s list of countries with local pricing, so you pay the global USD rates. Here are the CIA certification fees in Oman for the three-part route, converted at the pegged rate of OMR 0.3845 per dollar:',
        table: {
            columns: ['Item', 'IIA member', 'Non-member'],
            rows: [
                ['Application', 'USD 120 (≈ OMR 46)', 'USD 240 (≈ OMR 92)'],
                ['Part 1', 'USD 310 (≈ OMR 119)', 'USD 445 (≈ OMR 171)'],
                ['Part 2', 'USD 280 (≈ OMR 108)', 'USD 415 (≈ OMR 160)'],
                ['Part 3', 'USD 280 (≈ OMR 108)', 'USD 415 (≈ OMR 160)'],
                ['IIA fees for the full route', 'USD 990 (≈ OMR 381)', 'USD 1,515 (≈ OMR 583)'],
                ['Rescheduling or cancelling a booking (paid to Pearson VUE)', 'USD 75 (≈ OMR 29)', 'USD 75 (≈ OMR 29)'],
                ['GPC CIA course fees in Oman', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'Membership of the IIA Oman chapter is listed at USD 60 a year. On the full route, member prices are USD 525 lower than non-member prices, so joining before you apply usually pays for itself.',
            'The IIA has published 2027 prices: member fees rise (for example, Part 1 to USD 355), while the non-member application falls to USD 195 and non-member Part 1 rises to USD 475. Check which list applies on your registration date.',
            'Pearson VUE states that Oman\'s 5% VAT applies to test-takers sitting exams in Oman, and The IIA notes that applicable taxes may be collected, so budget for VAT on top of these amounts.',
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'The IIA, Oman chapter', url: 'https://www.theiia.org/oman' },
            { label: 'Pearson VUE, GCC VAT FAQs', url: 'https://www.pearsonvue.com/us/en/legal/taxfaqs/gcc-vat.html' },
        ],
    },

    comparison: {
        heading: 'CIA, CISA or IAP: *Choosing for an Omani Career*',
        intro: 'The three are often mentioned together, but each one fits a different stage and type of audit work.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it proves', 'You can audit any part of an organisation and run an audit function', 'You can audit information systems, IT controls and security', 'You understand internal audit basics'],
                ['Exams', 'Three parts, or one Challenge Exam for CA/CPA and CISA holders', 'One exam', 'One exam'],
                ['Experience', '1 or 2 years, depending on your degree', '5 years in IS audit, control or security, with some waivers', 'Not required'],
                ['Typical candidate', 'Auditors aiming for manager or head of internal audit', 'Auditors in banks, telecoms and technology-heavy firms', 'Graduates and people switching into audit'],
                ['Why it matters in Oman', 'Listed companies, banks and government-owned groups need audit leaders who know the Global Standards', 'Many audit teams have no in-house IT auditor, which makes the skill scarce', 'An entry point that later waives CIA Part 1'],
            ],
        },
        verdict: 'For most auditors in Oman, the CIA comes first, because it matches the Standards regulators now point to and the breadth a small team demands. Add the CISA if technology risk becomes your speciality; as a CISA holder you can later reach the CIA through the Challenge Exam. Start with the IAP only if you are new to audit.',
    },

    whyGpc: {
        heading: 'What You Get with *GPC*',
        points: [
            { title: 'A mentor who has done the job', text: 'Classes are led by Arpit Garg (CA, CIA, CISA), who has mentored 1,500+ professionals over 6+ years and teaches with audit cases, not slides alone.' },
            { title: 'Material matched to the current exam', text: 'Gleim content on the 2025 syllabus and 1000+ relevant MCQs, so your practice looks like the real test.' },
            { title: 'Saturday and Sunday live sessions', text: 'Our CIA online training in Oman runs on weekends, with every session recorded for the Sundays you are at work.' },
            { title: 'Study whenever it suits you', text: '24/7 LMS access to recordings, notes and question banks between live classes.' },
            { title: 'Straight answers before you enrol', text: 'We check your eligibility and explain IIA fees, membership and exam booking, so you know the full cost from day one.' },
            { title: 'Gulf classmates', text: 'Professionals from Dubai and Bahrain have prepared with us, so you study alongside people facing the same regional audit pressures.' },
        ],
    },

    enquiry: {
        heading: 'Get Batch Dates and Fees for *Oman*',
        paragraph: 'Share your background and target exam date, and an advisor will send the next batch schedule, the programme fee and a part-by-part plan for your CIA training in Oman.',
    },

    testimonials: {
        heading: 'Hear from *CIA Candidates* We Have Trained',
        paragraph: 'Auditors from across the Gulf and beyond on what changed after they enrolled.',
    },

    finalCta: {
        heading: 'Take the First Step Towards the *CIA*',
        paragraph: 'Tell us your role and exam goal. We will check your eligibility, explain every IIA fee in rials and map the three parts around your Omani work week, at no cost.',
        cta: 'Plan My CIA Route',
    },

    faqs: [
        {
            question: 'What is the total CIA certification cost in Oman?',
            answer: 'The IIA fees for the application and all three parts come to USD 990 (≈ OMR 381) for members and USD 1,515 (≈ OMR 583) for non-members, plus VAT where it applies. Add your training fee and any rescheduling charges to get your full CIA certification cost in Oman.',
        },
        {
            question: 'Do I pay VAT on CIA certification fees in Oman?',
            answer: "Budget for it. Pearson VUE says Oman's 5% VAT applies to test-takers sitting exams in Oman, and The IIA notes that applicable taxes may be collected. The base CIA certification fees in Oman are the global USD prices, so VAT is added on top.",
        },
        {
            question: 'What are the CIA course fees in Oman at GPC?',
            answer: 'The fee depends on the batch and on how many parts you need, so our advisors quote the current CIA course fees in Oman with a list of what is included: live classes, recordings, Gleim material and mentor support. Use the Get Started button on this page to ask.',
        },
        {
            question: 'Can I take the CIA exam in Muscat?',
            answer: 'The CIA is only delivered at Pearson VUE test centres, not online. Search the Pearson VUE locator for The IIA to see if a Muscat seat is available on your preferred dates; if not, you may need to sit at a centre elsewhere in the Gulf.',
        },
        {
            question: 'Should I sit the CIA in Arabic or English?',
            answer: 'Choose the language you read fastest under time pressure. English already uses the 2025 syllabus, and Arabic switches to it on 28 December 2026, so both languages test the same content from that date.',
        },
        {
            question: 'How do weekend classes fit the Friday–Saturday weekend in Oman?',
            answer: 'Our online CIA course Oman learners take is live on Saturdays and Sundays. Saturday is part of your weekend; on Sunday you can join after work or watch the recording, which is why our CIA online training in Oman includes recordings of every session.',
        },
        {
            question: 'Is the CIA or the CISA better for an auditor in an Omani bank?',
            answer: 'If you audit across the bank, from credit and treasury to governance and the Islamic window, the CIA fits better. If your work is mainly core banking systems, access controls and cyber risk, the CISA is closer. Many bank auditors eventually hold both.',
        },
        {
            question: 'How long does CIA exam preparation take?',
            answer: 'You have 3 years from acceptance to pass all three parts. With steady CIA exam preparation Oman professionals can plan one part at a time, booking each 180-day registration around quieter months in their audit calendar.',
        },
        {
            question: 'How do I find the best CIA training provider in Oman?',
            answer: "Compare a few things: IIA learning-partner status, material on the 2025 syllabus, who actually teaches the live classes, help between sessions and a clear split between IIA fees and the provider's own fee. Those checks apply to an online provider and a CIA training institute in Oman alike, and tell you more than a 'best CIA training provider in Oman' badge.",
        },
        {
            question: 'Is a CIA course in Oman worth it for my career?',
            answer: "For an internal audit career, usually yes. Listed companies must have their internal audit system reviewed by the audit committee, the FSA has pointed functions to the Global Internal Audit Standards, and the CIA was the certification Omani audit heads held most often in the IIA Oman 2022 survey. A CIA course in Oman is the most direct preparation for that path.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "CIA course in Oman from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Oman",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Oman",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Muscat',
            },
        ],
    },
};

export default ciaOman;
