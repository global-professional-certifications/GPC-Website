/**
 * CISA learner testimonials. Shown on the CISA enrolment landing page and on
 * the CISA location pages (src/components/Locations), which list learners
 * from the page's country first. `country` is set only where the employer
 * places the learner in that country without doubt.
 */
export interface CisaTestimonial {
  quote: string;
  author: string;
  role: string;
  companyname: string;
  country?: string;
}

export const cisaTestimonials: CisaTestimonial[] = [
  {
    quote: "I passed my CISA Exam. Thank you so much for your guidance and the efforts you put into the training. I truly couldn’t have done it without your insights and the solid foundation you helped me build. You are a truly valuable teacher, and I feel lucky to have been part of your first batch.",
    author: "Bhargav Tej",
    role: "Compliance Manager",
    companyname: "Micron"
  },
  {
    quote: "From CIA to CISA—Arpit Garg’s mentorship is truly comprehensive. The classes are so well-structured that no student is left with a single doubt. I highly recommend GPC for any global aspirant.",
    author: "Amit Mayani",
    role: "Group Head- Internal Audit & Systems Management",
    companyname: "Karimjee Group"
  },
  {
    quote: "The right guidance made my CISA journey smooth and successful. When the mentor is right, results follow. I give full credit to Arpit for helping me pass CISA with great ease.",
    author: "Jignesh Mehta",
    role: "Head- Internal Audit",
    companyname: "Qatar National Bank"
  },
  {
    quote: "Cleared CISA Certification on my first attempt. This journey wouldn’t have been possible without the outstanding guidance, structure, and consistent support provided by Global Professional Certifications, especially the exceptional mentorship of Arpit Garg.",
    author: "Praveen Yande",
    role: "Associate Director",
    companyname: "Alliantgroup India Talent"
  },
  {
    quote: "I am thrilled to have passed the CISA exam! This is my second major certification achieved under Arpit's exceptional mentorship, right after my CIA success. The structured support and continuous guidance at GPC made a massive difference in my preparation. Thank you for the unwavering support!",
    author: "Yogesh Soni",
    role: "Deputy General Manager",
    companyname: "Ather Energy"
  },
  {
    quote: "Delighted to have cleared the CISA exam on my first attempt! The course was well-structured, making complex concepts simple and practical to grasp. Extremely grateful to Mentor Arpit Garg for his exceptional guidance and continuous support throughout my preparation.",
    author: "Bharti Grover",
    role: "Senior Manager – Internal Audit",
    companyname: "E-commerce Company"
  },
  {
    quote: "Passing the CISA exam was a smooth journey, thanks to GPC! A big shoutout to Arpit Garg Sir for his exceptional guidance. The structured training made complex, technical topics easy to grasp for someone with a finance background. His exam strategy and MCQ insights were invaluable. Highly recommend GPC’s CISA program!",
    author: "Pooja Lakhotia",
    role: "Senior II",
    companyname: "Alliant Talent"
  },
  {
    quote: "A heartfelt thanks to Arpit Sir for his exceptional guidance and structured coaching! His CISA training was instrumental in helping me clear the examination. His in-depth subject knowledge and practical approach make his mentorship truly outstanding.",
    author: "Krinal Dabberu",
    role: "Senior Officer – Risk & Fraud",
    companyname: "United Arab Bank",
    country: "UAE"
  }
];
