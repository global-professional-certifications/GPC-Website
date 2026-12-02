'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FaArrowRight, FaCheckCircle, FaLock, FaSpinner } from 'react-icons/fa';
import intlTelInput from 'intl-tel-input';
import 'intl-tel-input/styles';
import type { CourseCode } from '../../content/locations/types';

/*
 * Inline version of the "Enquire Now" drawer form (EnquireStickyDrawer.tsx).
 * Posts to the same Zoho "General Enquiry" form with the same field names, so
 * leads land in the same place. Like the drawer, it submits a native form into
 * a hidden iframe because Zoho rejects fetch/XHR submissions.
 *
 * Differences: the page's course is pre-ticked and the phone field starts on
 * the page's country.
 */

const ZOHO_SUBMIT_URL = 'https://forms.zohopublic.in/globalprofessionalcertificat1/form/GeneralEnquiryForm/formperma/FqS8VLjjsbZdOQltxdaWtfETUsXY6aSPvvNJnOu9dSc/htmlRecords/submit';
const ZOHO_SUBMIT_TARGET = 'zoho-location-enquiry-frame';

const COURSE_OPTIONS: { label: string; value: string; code: CourseCode }[] = [
    { label: 'CIA (Certified Internal Auditor)', value: 'CIA', code: 'cia' },
    { label: 'CISA (Certified Information Systems Auditor)', value: 'CISA', code: 'cisa' },
    { label: 'IAP (Internal Audit Practitioner)', value: 'IAP', code: 'iap' },
];

const INPUT = 'w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all';
const LABEL = 'block text-xs font-semibold text-gray-700 mb-1.5';

export default function LocationEnquiryForm({ course, countryCode }: { course: CourseCode; countryCode: string }) {
    const initialCourse = COURSE_OPTIONS.find(o => o.code === course)?.value;
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [courses, setCourses] = useState<string[]>(initialCourse ? [initialCourse] : []);
    const [terms, setTerms] = useState(true);
    const [dialCode, setDialCode] = useState('');
    const [referrer, setReferrer] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    const [error, setError] = useState('');

    const formRef = useRef<HTMLFormElement>(null);
    const phoneRef = useRef<HTMLInputElement>(null);

    // Set after mount so server and client HTML match.
    useEffect(() => setReferrer(window.location.href), []);

    useEffect(() => {
        const el = phoneRef.current;
        if (!el) return;
        // Content stores a plain ISO code; intl-tel-input wants its literal union type.
        const initialCountry = countryCode as NonNullable<Parameters<typeof intlTelInput>[1]>['initialCountry'];
        const iti = intlTelInput(el, { initialCountry, separateDialCode: true });
        const sync = () => {
            const c = iti.getSelectedCountry();
            if (c?.dialCode) setDialCode(`+${c.dialCode}`);
        };
        sync();
        el.addEventListener('countrychange', sync);
        return () => {
            el.removeEventListener('countrychange', sync);
            iti.destroy();
        };
    }, [countryCode]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const phone = phoneRef.current?.value || '';
        const digits = phone.replace(/\D/g, '');

        let message = '';
        if (!name.trim()) message = 'Please enter your full name.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) message = 'Please enter a valid email address.';
        else if (digits.length < 7 || digits.length > 15) message = 'Please enter a valid phone number (7-15 digits).';
        else if (courses.length === 0) message = 'Please select a course you are interested in.';
        else if (!terms) message = 'Please accept the communication terms to proceed.';
        if (message) {
            setError(message);
            return;
        }

        setError('');
        setStatus('submitting');
        formRef.current?.submit();
        setTimeout(() => setStatus('success'), 1000);
    };

    if (status === 'success') {
        return (
            <div className="rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-sm" role="status">
                <FaCheckCircle className="mx-auto text-emerald-500 text-4xl" aria-hidden="true" />
                <p className="mt-4 text-lg font-bold text-gray-900">Thank you!</p>
                <p className="mt-1 text-sm text-gray-600">
                    Your enquiry has been received. Our advisors will contact you shortly with the course fee, batch dates and brochure.
                </p>
            </div>
        );
    }

    return (
        <>
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                action={ZOHO_SUBMIT_URL}
                method="POST"
                encType="multipart/form-data"
                target={ZOHO_SUBMIT_TARGET}
                className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 md:p-7 shadow-sm"
            >
                <input type="hidden" name="zf_referrer_name" value={referrer} />
                <input type="hidden" name="zf_redirect_url" value="" />
                <input type="hidden" name="zc_gad" value="" />
                <input type="hidden" name="PhoneNumber_countrycodeval" value={dialCode} />

                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <label htmlFor="loc-enquiry-name" className={LABEL}>Full Name <span className="text-red-500">*</span></label>
                        <input id="loc-enquiry-name" type="text" name="SingleLine" value={name} onChange={e => setName(e.target.value)} maxLength={255} placeholder="Your full name" autoComplete="name" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="loc-enquiry-email" className={LABEL}>Email Address <span className="text-red-500">*</span></label>
                        <input id="loc-enquiry-email" type="email" name="Email" value={email} onChange={e => setEmail(e.target.value)} maxLength={255} placeholder="you@company.com" autoComplete="email" className={INPUT} />
                    </div>
                </div>

                <div>
                    <label htmlFor="loc-enquiry-phone" className={LABEL}>Phone Number <span className="text-red-500">*</span></label>
                    <input ref={phoneRef} id="loc-enquiry-phone" type="tel" name="PhoneNumber_countrycode" autoComplete="tel" className={INPUT} />
                </div>

                <fieldset>
                    <legend className={LABEL}>Course Interested In <span className="text-red-500">*</span></legend>
                    <div className="grid gap-2 rounded-lg border border-gray-300 px-3.5 py-2.5">
                        {COURSE_OPTIONS.map(opt => (
                            <label key={opt.value} className="flex items-center gap-2.5 text-sm text-gray-900 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    name="MultipleChoice"
                                    value={opt.value}
                                    checked={courses.includes(opt.value)}
                                    onChange={e => setCourses(prev => (e.target.checked ? [...prev, opt.value] : prev.filter(c => c !== opt.value)))}
                                    className="h-4 w-4 rounded border-gray-300 accent-brand-blue cursor-pointer"
                                />
                                {opt.label}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input type="checkbox" name="TermsConditions" checked={terms} onChange={e => setTerms(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-brand-blue cursor-pointer" />
                    <span className="text-[11px] text-gray-600 leading-snug">
                        I authorize Global Professional Certifications &amp; its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. <span className="text-red-500">*</span>
                    </span>
                </label>

                {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs font-medium text-red-700" role="alert">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-bold text-sm text-white bg-brand-blue hover:bg-[#2e0e75] transition-all duration-200 shadow-md disabled:opacity-70"
                >
                    {status === 'submitting' ? <FaSpinner className="animate-spin" aria-hidden="true" /> : null}
                    <span>{status === 'submitting' ? 'SUBMITTING…' : 'SUBMIT ENQUIRY'}</span>
                    {status === 'idle' && <FaArrowRight className="text-xs" aria-hidden="true" />}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-gray-400 text-[11px] text-center">
                    <FaLock className="text-[10px]" aria-hidden="true" />
                    100% privacy. No spam. Direct consultation via WhatsApp &amp; email.
                </p>
            </form>
            <iframe name={ZOHO_SUBMIT_TARGET} title="Enquiry submission" hidden />
        </>
    );
}
