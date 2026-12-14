import type { LocationPageContent } from '../types';

/*
 * CIA course in Qatar.
 *
 * Facts checked 2026-12-03 against:
 * - theiia.org: CIA page (eligibility, IAP route, waivers, exam parts, languages,
 *   Arabic 2025-syllabus switch on 28 Dec 2026, Pearson VUE delivery), pricing
 *   page and 2027 pricing page, scoring page (600 on 250–750, 30-day retake),
 *   April 2026 press release on the unified CIA Challenge Exam, 2025 syllabus.
 * - IIA Qatar (Doha Chapter 321) "About us" page on theiia.org.
 * - QFMA Board Decision No. 5 of 2025, Governance Code for Listed Companies
 *   (Article 7 on internal audit; Article 2 one-year alignment period) and
 *   MAS Qatar note on its gazette date (17 Aug 2025).
 * - QCB Corporate Governance Instructions for banks (Circular 25/2022), as
 *   cited in Commercial Bank of Qatar's board committees charter.
 * - QNA on Law No. 7 of 2026 amending the State Audit Bureau Law No. 11 of 2016.
 * - EY / PwC alerts on Qatar's Pillar Two rules (Law No. 22 of 2024) and the
 *   GTA's Dhareeba registration (Aug 2026).
 * - VAT status: no VAT in force in Qatar as of late 2026 (Kintsugi, Deloitte).
 * - Weekend: Friday–Saturday, Sunday a working day.
 * - Salary: Robert Walters Middle East Salary Survey 2026, which publishes UAE
 *   ranges and states that Qatar ranges are "closely comparable". No recruiter
 *   guide with Qatar-specific internal audit rows was found (Cooper Fitch,
 *   Michael Page, Hays and FPA publish UAE/KSA figures only), so the table is
 *   labelled as a UAE-benchmark proxy and converted at 1 AED ≈ 0.991 QAR.
 * GPC claims (mentor, 1,500+ learners, weekend classes with recordings, QNB
 * testimonial) come from content already published on this site.
 */

const IIA_PRICING = 'https://www.theiia.org/en/certifications/new-to-certification/pricing/';
const ROBERT_WALTERS_2026 =
    'https://www.robertwalters.ae/content/dam/robert-walters-redesign/country/middle-east/files/reports---e-guides-2026/Robert%20Walters%20Middle%20East%20Salary%20Survey%202026.pdf';

const ciaQatar: LocationPageContent = {
    slug: 'certified-internal-auditor-cia-qatar',
    course: 'cia',
    country: 'Qatar',
    countryCode: 'qa',

    seo: {
        title: 'CIA Course in Qatar | CIA Training, Fees in QAR & Exam Prep | GPC',
        description: 'CIA course in Qatar for auditors facing the QFMA 2025 Governance Code: live online CIA training, Gleim 2025 syllabus content, IIA fees in QAR and Doha exam guidance.',
        keywords: [
            'CIA course in Qatar',
            'CIA training in Qatar',
            'CIA certification course Qatar',
            'CIA exam preparation Qatar',
            'CIA training institute in Qatar',
            'CIA certification fees in Qatar',
            'Best CIA training provider in Qatar',
            'CIA course fees in Qatar',
            'CIA online training in Qatar',
            'CIA certification cost in Qatar',
            'Online CIA course Qatar',
        ],
    },

    hero: {
        h1: '*CIA Course in Qatar* for Auditors Facing Tougher Board Scrutiny',
        intro: "Qatar's new governance code has internal audit heads at listed firms reporting to the audit committee every quarter and certifying the accounts. Our CIA course in Qatar prepares you for that seat with live online classes, Gleim material on the 2025 syllabus and a mentor who keeps you moving until you have passed all three parts at a Doha test centre.",
        cta: 'Speak to a CIA Mentor',
    },

    whatIs: {
        heading: 'Certified Internal Auditor (CIA): *What It Is*',
        paragraph: 'The Certified Internal Auditor is the global internal audit credential awarded by The IIA after three exams on fundamentals, engagements and running an audit function.',
    },

    fit: {
        heading: 'Who Gains Most from the *CIA Certification* in Qatar?',
        intro: 'CIA training in Qatar is a serious commitment of evenings and weekends. It usually repays that effort if one of these describes you:',
        bullets: [
            'You work in internal audit at a company listed on the Qatar Stock Exchange, where the 2025 QFMA code now expects the function to be independent of management, staffed by qualified people and in direct contact with the audit committee.',
            'You audit a bank or finance company supervised by Qatar Central Bank, whose governance instructions put internal audit plans, staffing and independence under the board audit committee.',
            'You sit in an audit or control unit of a ministry or government body that the State Audit Bureau reviews, and you want your methods to stand up to its scrutiny.',
            'You are an external auditor in West Bay or Lusail thinking about an in-house role at an energy, real estate or infrastructure group.',
            'You hold an ACCA, CA or CPA and want a credential that marks you as an internal auditor rather than an accountant.',
            'You are a Qatari national building a career in audit and would rather sit the exam in Arabic.',
            'If you have no audit experience yet, begin with the IAP instead. It needs no experience and waives CIA Part 1 later.',
        ],
        cta: 'Ask Whether the CIA Suits Me',
    },

    eligibility: {
        heading: '*CIA Eligibility* for Qatar Candidates: Can You Apply?',
        intro: 'No Qatar-specific rules apply. The IIA checks your degree, your audit-related experience or a recognised credential, exactly as it does worldwide.',
        table: {
            columns: ['Your starting point', 'What The IIA asks for', 'Exams you sit'],
            rows: [
                ["Master's degree", '1 year of internal audit or related work', 'Parts 1, 2 and 3'],
                ["Bachelor's degree", '2 years of internal audit or related work', 'Parts 1, 2 and 3'],
                ['Active IAP holder', '5 years of experience (less with a degree)', 'Parts 2 and 3; Part 1 is waived'],
                ['Student or no degree', 'Pass the IAP within 2 years of applying', 'IAP first, then the CIA'],
                ['ACCA qualified member', 'Education and experience both waived', 'Parts 1, 2 and 3'],
                ['US CPA with an active licence', 'Education waived; experience still needed', 'Parts 1, 2 and 3'],
                ['CISA holder or accountant from an IIA-recognised body', 'Meet the Challenge Exam criteria', 'One unified CIA Challenge Exam'],
            ],
        },
        note: 'You can sit the exams before your experience is complete. Quality assurance, risk, compliance, external audit and internal control work all count as related experience.',
    },

    whyNotGeneric: {
        heading: 'Short Courses Teach Topics. *The CIA* Proves Judgement.',
        paragraphs: [
            'Article 7 of the QFMA code asks the audit committee of a listed company to make sure its internal auditors have the highest professional qualifications and keep up with international audit standards. A two-day workshop certificate is hard to point to when an audit committee asks how its team meets that test.',
            "The CIA is examined against The IIA's Global Internal Audit Standards. Passing three proctored exams shows you can scope an engagement, weigh evidence, judge fraud risk and report findings that management may not want to hear.",
            'Stakes are rising in the public sector too. Since July 2026, giving the State Audit Bureau false information or obstructing its work can carry criminal penalties, so government entities need audit and control teams that document and escalate properly.',
        ],
    },

    accreditation: {
        heading: 'Our Link to *The IIA* and the Gleim Syllabus',
        paragraph: 'GPC is recognised as an IIA India Authorized Learning Partner, and every CIA batch we run is taught from Gleim CIA Review written for the 2025 syllabus. That means the content follows the current exam blueprint, while your mentor brings in Qatari cases such as QCB inspection findings, listed-company audit committee reports and public-sector reviews.',
        whyItMatters: 'Why it matters: content written to the current blueprint keeps your study time on what is actually examined. When you compare any CIA training institute in Qatar, ask which syllabus version its material covers and whose question bank you will practise on. Old notes on the 2019 syllabus can cost you a part.',
    },

    syllabus: {
        heading: 'The Latest *CIA Syllabus* in Qatar',
        intro: 'The English exam has followed the 2025 syllabus since 28 May 2025, and the Arabic exam switches on 28 December 2026. A sound CIA certification course Qatar candidates join should teach this version. Percentages show each domain’s share of the exam:',
        parts: [
            {
                title: 'Part 1: Internal Audit Fundamentals',
                bullets: [
                    'Foundations of Internal Auditing (35%)',
                    'Ethics and Professionalism (20%)',
                    'Governance, Risk Management and Control (30%)',
                    'Fraud Risks (15%)',
                ],
            },
            {
                title: 'Part 2: Internal Audit Engagement',
                bullets: [
                    'Engagement Planning (50%)',
                    'Information Gathering, Analysis and Evaluation (40%)',
                    'Engagement Supervision and Communication (10%)',
                ],
            },
            {
                title: 'Part 3: Internal Audit Function',
                bullets: [
                    'Internal Audit Operations (25%)',
                    'Internal Audit Plan (15%)',
                    'Quality of the Internal Audit Function (15%)',
                    'Engagement Results and Monitoring (45%)',
                ],
            },
        ],
        cta: 'Reserve My Seat in the Next Batch',
        sources: [{ label: 'The IIA, CIA exam syllabus (2025)', url: 'https://www.theiia.org/cia2025' }],
    },

    preparation: {
        heading: '*CIA Exam Preparation* in Qatar: Study Plan for Sunday-to-Thursday Week',
        intro: 'CIA exam preparation Qatar professionals can keep up with has to respect a Sunday-to-Thursday working week and busy reporting quarters. These six points come up most often with our learners:',
        points: [
            { title: 'Fix your test date before you study', text: 'An exam registration lasts 180 days. Pick a Doha slot first and count backwards, so quarter-end and audit committee deadlines do not quietly eat your plan.' },
            { title: 'Treat Saturday as your anchor', text: 'Our CIA online training in Qatar runs live on Saturdays and Sundays. Saturday falls on your weekend; because Sunday is a working day in Qatar, use the session recordings on the LMS to catch up.' },
            { title: 'Lead with your strongest part', text: 'The IIA lets you take the parts in any order. If you already run fieldwork, Part 2 may be the quickest win and builds confidence for Part 3.' },
            { title: 'Drill questions under exam timing', text: "Use Gleim's question bank with a clock running: 150 minutes for Part 1 and 120 for Parts 2 and 3. Write down why each wrong answer tempted you." },
            { title: 'Anchor topics in local cases', text: 'Tie each domain to something real: a QCB finding, a quarterly report to your audit committee or new Pillar Two tax data your group must now produce.' },
            { title: 'Choose your exam language early', text: 'Arabic candidates move to the 2025 syllabus from 28 December 2026. If you plan to sit in Arabic, make sure your study material matches that version.' },
        ],
        cta: 'Build My Study Plan with a Mentor',
    },

    salary: {
        heading: 'What Internal Audit Roles Pay: *Qatar Salary* Benchmarks',
        intro: "Robert Walters' 2026 Middle East survey publishes UAE salaries and states that pay in Qatar is closely comparable, so we use its ranges as the nearest recruiter benchmark, converted to QAR:",
        table: {
            columns: ['Role', 'Sector', 'Published range (AED per month)', 'Approx. QAR per month'],
            rows: [
                ['Internal Auditor', 'Accounting and finance (corporate)', '18,000 – 25,000', '17,800 – 24,800'],
                ['Internal Auditor', 'Banking and financial services', '30,000 – 50,000', '29,700 – 49,600'],
                ['Internal Audit Manager', 'Accounting and finance (corporate)', '30,000 – 45,000', '29,700 – 44,600'],
                ['Head of Internal Audit', 'Accounting and finance (corporate)', '60,000 – 85,000', '59,500 – 84,200'],
                ['Head of Operational Risk', 'Banking and financial services', '50,000 – 70,000', '49,600 – 69,400'],
                ['Head of Compliance', 'Banking and financial services', '70,000 – 110,000', '69,400 – 109,000'],
            ],
        },
        note: 'Figures are monthly basic salaries, excluding benefits and bonuses, and are a regional benchmark rather than a Qatar-only survey. Housing and other allowances common in Qatar packages come on top. No guide isolates a CIA premium, so see the credential as what makes you competitive for the next row.',
        sources: [{ label: 'Robert Walters, Middle East Salary Survey 2026', url: ROBERT_WALTERS_2026 }],
    },

    examStructure: {
        heading: 'How the *CIA Exams* Are Set and Scored',
        intro: 'Each part is a computer-based, multiple-choice exam taken at a Pearson VUE test centre.',
        table: {
            columns: ['Exam', 'Questions', 'Duration', 'Pass mark'],
            rows: [
                ['Part 1: Internal Audit Fundamentals', '125', '150 minutes', 'Scaled 600 (scale 250–750)'],
                ['Part 2: Internal Audit Engagement', '100', '120 minutes', 'Scaled 600 (scale 250–750)'],
                ['Part 3: Internal Audit Function', '100', '120 minutes', 'Scaled 600 (scale 250–750)'],
            ],
        },
        notes: [
            'Once accepted into the programme, you have 3 years to finish. Results are issued within three weeks, and a failed part can be retaken after 30 days.',
            'There is no remote-proctored option. Pearson VUE has test centres in Doha, but not every centre delivers IIA exams, so confirm availability in the Pearson VUE locator before you pay.',
            'The unified CIA Challenge Exam, open to eligible accountants and CISA holders, runs in February, June, September and November windows.',
        ],
        sources: [
            { label: 'The IIA, CIA certification', url: 'https://www.theiia.org/en/certifications/cia/' },
            { label: 'The IIA, scoring', url: 'https://www.theiia.org/en/certifications/scoring/' },
            { label: 'The IIA, unified Challenge Exam (April 2026)', url: 'https://www.theiia.org/en/content/communications/press-releases/2026/april/the-iia-enhances-cia-challenge-exam-program-expanding-access-through-new-experience-based-pathway-pilot/' },
            { label: 'Pearson VUE, The IIA', url: 'https://www.pearsonvue.com/iia' },
        ],
    },

    cost: {
        heading: 'Your *CIA Certification Cost* in Qatar, in QAR',
        intro: 'The IIA bills in US dollars, so the CIA certification fees in Qatar match the global list. Converted at the riyal peg of 3.64, the exam route currently costs:',
        table: {
            columns: ['Item', 'IIA member', 'Non-member'],
            rows: [
                ['Application fee', 'USD 120 (≈ QAR 437)', 'USD 240 (≈ QAR 874)'],
                ['Part 1 exam', 'USD 310 (≈ QAR 1,128)', 'USD 445 (≈ QAR 1,620)'],
                ['Part 2 exam', 'USD 280 (≈ QAR 1,019)', 'USD 415 (≈ QAR 1,511)'],
                ['Part 3 exam', 'USD 280 (≈ QAR 1,019)', 'USD 415 (≈ QAR 1,511)'],
                ['All IIA fees, exam route', 'USD 990 (≈ QAR 3,604)', 'USD 1,515 (≈ QAR 5,515)'],
                ['Pearson VUE reschedule or cancellation', 'USD 75 (≈ QAR 273)', 'USD 75 (≈ QAR 273)'],
                ['GPC CIA course fees in Qatar', 'Shared by our advisors', 'Shared by our advisors'],
            ],
        },
        notes: [
            'The IIA has published 2027 prices: members will pay USD 145 to apply and USD 355, 325 and 325 for the three parts; non-members USD 195, 475, 435 and 435. Check the price on your registration date.',
            'Joining The IIA through the Qatar chapter, which has served Doha auditors since 2003, gives member pricing. Weigh the membership fee against the exam savings.',
            "Qatar had not introduced VAT at the time of writing, although a draft law has been approved. The IIA notes that applicable local taxes may be collected.",
        ],
        sources: [
            { label: 'The IIA, certification pricing', url: IIA_PRICING },
            { label: 'The IIA, 2027 pricing', url: 'https://www.theiia.org/en/certifications/new-to-certification/Pricing/2027/' },
            { label: 'IIA Qatar, about the chapter', url: 'https://www.theiia.org/en/affiliates/IIA-Qatar/about-us/' },
        ],
    },

    comparison: {
        heading: 'CIA, CISA or IAP: The Right Pick for *Qatar Professionals*',
        intro: 'Each answers a different question about where your career is heading.',
        table: {
            columns: ['', 'CIA', 'CISA', 'IAP'],
            rows: [
                ['Issued by', 'The IIA', 'ISACA', 'The IIA'],
                ['What it covers', 'Internal audit of governance, risk and control across the business', 'Auditing information systems, IT controls and security', 'Core internal audit knowledge for newcomers'],
                ['Exams', '3 parts, or 1 Challenge Exam if eligible', '1 exam', '1 exam'],
                ['Experience', '1–2 years with a degree', '5 years in IS audit, control or security (some waivers)', 'None'],
                ['Typical next role', 'Audit manager, Internal Audit Director, CAE', 'IT audit lead, technology risk manager', 'Junior internal auditor'],
                ['Where it counts in Qatar', 'QFMA-listed companies, QCB-supervised banks, government audit units', 'Banks and state entities with heavy IT and cyber risk', 'A first credential that waives CIA Part 1'],
            ],
        },
        verdict: 'Aiming to run an audit function or report to an audit committee? Choose the CIA. If most of your work is systems and cyber controls, the CISA fits better, and some senior auditors hold both. New to audit? Start with the IAP and step up to the CIA.',
    },

    whyGpc: {
        heading: 'Why Choose *Global Professional Certifications* in Qatar?',
        points: [
            { title: 'A practitioner as your mentor', text: 'Classes are led by Arpit Garg (CA, CIA, CISA), whose structured guidance has helped 1,500+ working professionals towards global certifications.' },
            { title: 'Current, exam-aligned content', text: 'Gleim study material and question banks written for the 2025 syllabus are included in the programme.' },
            { title: 'Live classes plus full recordings', text: 'Our CIA online training in Qatar runs live on weekends, and every session is recorded on the LMS for the days work runs late.' },
            { title: 'Standards explained through real work', text: 'Each topic is linked to audit committee reporting, regulator findings, fraud cases and control testing you will recognise.' },
            { title: 'Straight answers on fees and eligibility', text: 'Before you pay, we explain your eligibility route, IIA fees and how to book a Doha exam slot.' },
            { title: 'Trusted by audit leaders in Qatar', text: 'Our learner stories include a Head of Internal Audit at Qatar National Bank, who credits Arpit\'s mentoring for passing the CISA.' },
        ],
    },

    enquiry: {
        heading: 'Plan Your *CIA Training* in Qatar',
        paragraph: 'Share your role and experience, and an advisor will send the next batch dates, the CIA course fees in Qatar and an eligibility check for your CIA training in Qatar.',
    },

    testimonials: {
        heading: 'Learners Who Took the *Same Path*',
        paragraph: 'Audit and finance professionals, including leaders at Gulf employers, on studying with GPC.',
    },

    finalCta: {
        heading: 'Your Next Audit Committee Could See a *CIA*',
        paragraph: 'Tell us your audit role and target exam month. We will send batch dates, the programme fee and a part-by-part plan that fits around your Sunday-to-Thursday week in Qatar.',
        cta: 'Send Me the CIA Plan',
    },

    faqs: [
        {
            question: 'What is the total CIA certification cost in Qatar?',
            answer: "IIA fees for the application and all three parts come to USD 1,515 (about QAR 5,515) for non-members or USD 990 (about QAR 3,604) for members. Add your training fee to get the full CIA certification cost in Qatar, and budget USD 75 for any Pearson VUE reschedule.",
        },
        {
            question: 'Will CIA certification fees in Qatar go up in 2027?',
            answer: 'Yes. The IIA has published 2027 prices, with Part 1 rising to USD 355 for members and USD 475 for non-members. Because CIA certification fees in Qatar are charged in US dollars, the QAR amount moves with these list prices, not the exchange rate.',
        },
        {
            question: 'How much are the CIA course fees in Qatar at GPC?',
            answer: 'It depends on the batch and on how many parts you need. Our advisors share the current CIA course fees in Qatar along with what is included, such as live classes, recordings, Gleim material and mentor support. Ask through our contact form.',
        },
        {
            question: 'Is there an online CIA course Qatar professionals can take around work?',
            answer: 'Yes. Our online CIA course Qatar learners follow runs live on Saturdays and Sundays, with every class recorded, so Sunday sessions can be watched later if you are at work. Only the exams themselves are taken in person.',
        },
        {
            question: 'Where do I sit the CIA exam in Qatar?',
            answer: 'At a Pearson VUE test centre. There is no online-proctored CIA exam. Doha has Pearson VUE centres, but check the Pearson VUE locator for one currently delivering IIA exams before you schedule.',
        },
        {
            question: 'Can I take the CIA exam in Arabic in Qatar?',
            answer: 'Yes, Arabic is one of the CIA exam languages. The Arabic exam moves from the 2019 syllabus to the 2025 syllabus on 28 December 2026, so anyone sitting in Arabic from then on should study the new content.',
        },
        {
            question: 'Is the CIA better than the CISA for auditors in Qatar?',
            answer: 'Neither is better in general. The CIA suits auditors who want to lead an internal audit function under QFMA or QCB rules, while the CISA suits IT and cyber audit roles. CISA holders can also qualify for the one-part CIA Challenge Exam.',
        },
        {
            question: 'How do I choose the best CIA training provider in Qatar?',
            answer: "Compare a classroom CIA training institute in Qatar and online options on the same points: IIA learning-partner status, 2025 syllabus material, who teaches live, recordings for missed classes and a clear split between IIA fees and the training fee. Those checks matter more than a 'best CIA training provider in Qatar' label.",
        },
        {
            question: 'Can I start CIA exam preparation Qatar-side before I have two years of experience?',
            answer: 'Yes. The IIA lets you sit the exams before your experience is complete, so you can begin CIA exam preparation Qatar employers will value early and finish the experience requirement within your 3-year programme window.',
        },
        {
            question: 'Is a CIA certification course Qatar employers recognise worth it?',
            answer: "For a career in internal audit, usually. The 2025 QFMA code asks for highly qualified internal auditors, and Robert Walters' 2026 regional benchmark, which it says is closely comparable for Qatar, puts Head of Internal Audit pay at about QAR 59,500–84,200 a month. CIA training in Qatar is the most direct route to roles like that.",
        },
    ],

    // JSON-LD values (see components/Locations/schema.ts). Batch dates and class
    // times are not published yet: add them here once confirmed.
    schema: {
        datePublished: '2026-12-04',
        dateModified: '2026-12-08',
        courseDescription: "CIA course in Qatar from an IIA India Authorized Learning Partner: live weekend classes online, Gleim study material on the 2025 syllabus and a CA, CIA, CISA mentor who guides you through all three exam parts.",
        audience: "Internal auditors, external auditors moving in-house, and finance, risk and compliance professionals in Qatar",
        prerequisites: "Set by The IIA: a bachelor's degree with 2 years of internal audit or related experience, or a master's degree with 1 year. Candidates without a degree qualify through an active IAP.",
        instances: [
            {
                key: 'online',
                name: "CIA Online Live Weekend Batch for Qatar",
                description: "Live weekend classes online with recorded sessions, Gleim study material on the 2025 syllabus and mentor support.",
                mode: 'Online',
                days: ['Saturday', 'Sunday'],
                timezone: 'Asia/Qatar',
            },
        ],
    },
};

export default ciaQatar;
