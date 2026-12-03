import React from "react";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiClock,
    FiLock,
    FiMail,
    FiMapPin,
    FiMessageSquare,
    FiPhone,
    FiShield,
} from "react-icons/fi";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { Link } from '../routing';
import ContactForm from './ContactForm';
import { SchemaMarkup, getContactPageSchema, getLocalBusinessSchema, generateBreadcrumbSchema } from "../Schema";

/*
 * /contact. Layout follows the "Contact — Desktop" design: hero with three
 * contact cards overlapping it, an advisor panel beside the Zoho form, the
 * office card over the map, and quick links.
 *
 * Location pages link to #enquiry-form, so keep that id on the form section.
 * The design's office-hours rows are left out until GPC publishes its hours.
 */

const EMAIL = "cia@globalprofessionalcertifications.com";
const MAILTO = `mailto:${EMAIL}?subject=Inquiry&body=Hi there, I would like to know more about...`;
const PHONE_DISPLAY = "+91 87360 83099";
const TEL = "tel:+918736083099";
const DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=Global+Professional+Certifications%2C+Capital+Business+Park%2C+Sector+48%2C+Gurugram";
const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.107943505472!2d77.09730627488064!3d28.44616227576705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19b4d61ec377%3A0xc27972389edd6342!2sGlobal%20Professional%20Certifications!5e0!3m2!1sen!2sin!4v1777889501154!5m2!1sen!2sin";

const contactCards = [
    {
        icon: FiMail,
        label: "Email",
        value: EMAIL,
        text: "Course details, guidance or support.",
        href: MAILTO,
        external: false,
    },
    {
        icon: FiPhone,
        label: "Call",
        value: PHONE_DISPLAY,
        text: "Speak directly about your goals.",
        href: TEL,
        external: false,
    },
    {
        icon: FiMapPin,
        label: "Visit",
        value: "Capital Business Park, Tower B",
        text: "Sohna Rd, Sector 48, Gurugram",
        href: DIRECTIONS_URL,
        external: true,
    },
];

/*
 * Card value text. From the sm breakpoint the email and the office line stay
 * on one line, and the desktop columns are sized to them (1.55fr / 0.8fr /
 * 1.25fr). On phones the value sits beside the icon; the email breaks after
 * the "@" and its domain fits at 14px from 375px wide (measured in Poppins:
 * 256px at 14px, 237px at 13px), with overflow-wrap as a last resort.
 */
const VALUE_CLASS: Record<string, string> = {
    Email: "text-[13px] [overflow-wrap:anywhere] min-[375px]:text-sm sm:whitespace-nowrap sm:text-[15px] lg:text-[17px]",
    Call: "text-base md:text-lg",
    Visit: "text-[15px] sm:whitespace-nowrap sm:text-base lg:text-[17px]",
};

/** Lets the email break after the "@" on phones; on wider screens VALUE_CLASS keeps it on one line. */
const cardValue = (value: string) => {
    const at = value.indexOf("@");
    if (at === -1) return value;
    return <>{value.slice(0, at + 1)}<wbr />{value.slice(at + 1)}</>;
};

const advisorPoints = [
    { icon: FiMessageSquare, title: "Free consultation", text: "Talk through eligibility and a study plan at no cost." },
    { icon: FiClock, title: "Reply within 24 hours", text: "A real advisor responds on every working day." },
    { icon: FiShield, title: "No spam, ever", text: "We only send what you asked for." },
];

const socials = [
    { icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/company/global-professional-certifications/" },
    { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/global__professionals" },
    { icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com/@global-professional-cert" },
];

const quickLinks = [
    { title: "Explore courses", text: "CIA, CISA, IAP and more", to: "/courses" },
    { title: "Upcoming batches", text: "See dates and enrol", to: "/upcoming" },
    { title: "Corporate training", text: "Programs for your team", to: "/corporate/gtm-trainings" },
];

export default function ContactUs() {
    const contactPageSchema = getContactPageSchema({
        name: "Contact Global Professional Certifications",
        description: "Reach out to our team for queries, support, or course guidance. We are here to help you achieve your certification goals.",
        url: "https://globalprofessionalcertifications.com/contact"
    });

    const localBusinessSchema = getLocalBusinessSchema({
        name: "Global Professional Certifications",
        description: "Leading institute for CIA, CISA, and IAP certification training. Expert-led programs for audit and risk professionals.",
        address: "5th Floor, Unit 502, Tower B, Capital Business Park, Sohna Rd, Sector 48, Gurugram, Haryana, India - 122018",
        phone: PHONE_DISPLAY,
        email: EMAIL
    });

    const breadcrumbSchema = generateBreadcrumbSchema("/contact");

    const contactPointSchema = {
        "@context": "https://schema.org",
        "@type": "ContactPoint",
        "telephone": "+91-87360-83099",
        "contactType": "customer service",
        "email": EMAIL,
        "availableLanguage": ["English", "Hindi"]
    };

    const postalAddressSchema = {
        "@context": "https://schema.org",
        "@type": "PostalAddress",
        "streetAddress": "5th Floor, Unit 502, Tower B, Capital Business Park, Sohna Rd, Sector 48",
        "addressLocality": "Gurugram",
        "addressRegion": "Haryana",
        "postalCode": "122018",
        "addressCountry": "IN"
    };

    return (
        <div className="font-poppins">
            <SchemaMarkup schema={[contactPageSchema, localBusinessSchema, contactPointSchema, postalAddressSchema, breadcrumbSchema]} />

            {/* ───── Hero ───── */}
            <section className="relative overflow-hidden bg-brand-blue pt-10 pb-24 sm:pt-16 sm:pb-36 md:pt-20 md:pb-44">

                <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                    {/* Same background, weight, leading and orange accent as the home hero (Hero.tsx). */}
                    <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                        Get in touch{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">with us</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-200 lg:text-lg">
                        Questions about CIA, CISA, IAP or any of our programs? Our advisors will help you pick the right course and map out your next steps.
                    </p>
                </div>
            </section>

            {/* ───── Contact cards (overlap the hero) + form ───── */}
            <section className="bg-[#f5f3fb] pb-20 md:pb-28">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="relative z-10 -mt-14 grid gap-3 sm:-mt-24 sm:gap-5 md:-mt-32 lg:grid-cols-[1.55fr_0.8fr_1.25fr]">
                        {contactCards.map(card => (
                            <a
                                key={card.label}
                                href={card.href}
                                {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                className="group flex flex-col rounded-xl border border-gray-100 bg-white p-4 shadow-[0_10px_30px_-12px_rgba(58,18,146,0.25)] transition-all sm:p-6 duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(58,18,146,0.35)]"
                            >
                                {/* Phones: icon on the left, the details beside it, no label. sm and up: icon + label row, value below. */}
                                <div className="flex items-center gap-3 sm:block">
                                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-blue text-white sm:hidden" aria-hidden="true">
                                        <card.icon size={18} />
                                    </span>
                                    <div className="min-w-0">
                                        <div className="hidden items-center gap-3 sm:flex">
                                            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-blue text-white" aria-hidden="true">
                                                <card.icon size={18} />
                                            </span>
                                            <p className="font-poppins text-base font-semibold text-brand-blue sm:text-lg md:text-xl">{card.label}</p>
                                        </div>
                                        <p className={`font-normal text-gray-900 sm:mt-5 ${VALUE_CLASS[card.label]}`}>{cardValue(card.value)}</p>
                                        <p className="mt-1 text-xs text-gray-500">{card.text}</p>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Location pages link here */}
                    <div id="enquiry-form" className="mt-20 scroll-mt-24 md:mt-28">
                        <div className="grid overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_-20px_rgba(58,18,146,0.25)] lg:grid-cols-[1fr_1.85fr]">
                            {/* Advisor panel */}
                            <div className="relative flex flex-col overflow-hidden bg-[#1f0a5c] p-8 text-white md:p-10">
                                <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-white/10" aria-hidden="true" />
                                <div className="pointer-events-none absolute -bottom-40 -right-10 h-96 w-96 rounded-full border border-white/5" aria-hidden="true" />

                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">Talk to an advisor</p>
                                <h2 className="mt-4 text-2xl font-bold leading-tight md:text-3xl">Get a personalised certification plan</h2>
                                <p className="mt-4 text-sm leading-relaxed text-white/75">
                                    Share a few details and an advisor will reach out with eligibility, schedules and fees for your program.
                                </p>

                                <ul className="mt-8 space-y-6">
                                    {advisorPoints.map(pt => (
                                        <li key={pt.title} className="flex gap-4">
                                            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/10 text-white/80">
                                                <pt.icon size={15} aria-hidden="true" />
                                            </span>
                                            <div>
                                                <p className="text-sm font-semibold">{pt.title}</p>
                                                <p className="mt-0.5 text-xs leading-relaxed text-white/65">{pt.text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                <div className="relative mt-auto border-t border-white/10 pt-6 lg:mt-16">
                                    <p className="text-xs font-medium text-white/70">Follow us</p>
                                    <div className="mt-3 flex gap-2.5">
                                        {socials.map(s => (
                                            <a
                                                key={s.label}
                                                href={s.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={s.label}
                                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white hover:text-brand-blue"
                                            >
                                                <s.icon size={14} aria-hidden="true" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Form */}
                            <div className="p-6 md:p-10">
                                <h2 className="text-2xl font-bold text-gray-900">Send us a message</h2>
                                <p className="mt-2 text-sm text-gray-600">
                                    Tell us which certification you&rsquo;re aiming for and we&rsquo;ll come back with everything you need to begin.
                                </p>
                                <ContactForm />
                                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-500">
                                    <FiLock aria-hidden="true" />
                                    Your details are kept private. See our{" "}
                                    <Link to="/privacy" className="font-medium text-brand-blue underline underline-offset-2">Privacy Policy</Link>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ───── Office + map ───── */}
            <section id="office-location" className="bg-white py-20 md:py-28">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="mx-auto max-w-xl text-center">
                        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Visit our office</h2>
                        <p className="mt-3 text-sm text-gray-600 md:text-base">
                            Drop by to meet an advisor in person. We recommend booking a slot first.
                        </p>
                    </div>

                    {/* Address card on the left (address at the top, buttons at the bottom), map on the right; stacked on mobile */}
                    <div className="mt-12 grid gap-6 lg:grid-cols-[22rem_1fr]">
                        <div className="flex flex-col justify-between gap-8 rounded-xl border border-gray-200 bg-white p-6 shadow-[0_10px_30px_-12px_rgba(58,18,146,0.2)] md:p-8">
                            <address className="text-sm not-italic leading-relaxed text-gray-700">
                                5th Floor, Unit 502, Tower B<br />
                                Capital Business Park, Sohna Rd<br />
                                Sector 48, Gurugram, Haryana 122018<br />
                                India
                            </address>
                            <div className="flex flex-wrap gap-3">
                                <a
                                    href={DIRECTIONS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2e0e75]"
                                >
                                    Get directions <FiArrowUpRight aria-hidden="true" />
                                </a>
                                <a
                                    href={TEL}
                                    className="inline-flex items-center rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-brand-blue transition-colors hover:border-brand-blue/40"
                                >
                                    Book a visit
                                </a>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-[#ecebf5]">
                            <iframe
                                src={MAP_EMBED_URL}
                                title="Global Professional Certifications on Google Maps"
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                                className="block h-[340px] w-full border-0 lg:h-full lg:min-h-[420px]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ───── Quick links ───── */}
            <section className="bg-white pb-20 md:pb-28">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <h2 className="text-center text-xl font-bold text-gray-900 md:text-2xl">Looking for something specific?</h2>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {quickLinks.map(q => (
                            <Link
                                key={q.title}
                                to={q.to}
                                className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-5 transition-all hover:border-brand-blue/40 hover:shadow-md"
                            >
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{q.title}</p>
                                    <p className="mt-0.5 text-xs text-gray-500">{q.text}</p>
                                </div>
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1edfb] text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                                    <FiArrowRight size={14} aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
