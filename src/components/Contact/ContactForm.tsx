'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiCheckCircle, FiLoader } from 'react-icons/fi';
import intlTelInput from 'intl-tel-input';
import 'intl-tel-input/styles';

/*
 * Contact page form. Built from Zoho's HTML export of the "Contact Us" form
 * (formperma dhyWRo9…): the field `name`s below must match that export
 * exactly, or Zoho records arrive empty.
 *
 * Zoho rejects fetch/XHR posts, so the native form submits into a hidden
 * iframe and the visitor stays on the page (same approach as
 * EnquireStickyDrawer.tsx).
 *
 * Zoho's phone field is two inputs: PhoneNumber_countrycodeval holds the
 * dial code (e.g. +971) and PhoneNumber_countrycode the number. intl-tel-input
 * supplies the dial code.
 */

const ZOHO_SUBMIT_URL = 'https://forms.zohopublic.in/globalprofessionalcertificat1/form/test/formperma/dhyWRo9OQq2PMHOBuot4MO6FFak81uSy8doxun7Y2nw/htmlRecords/submit';
const ZOHO_SUBMIT_TARGET = 'zoho-contact-form-frame';

const COURSES = ['CIA – Specific Part', 'CIA – All Parts', 'CISA', 'CRMA', 'IAP', 'CIA Challenge'];

const INPUT = 'w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-blue';
const LABEL = 'mb-1.5 block text-xs font-semibold text-gray-700';
const Req = () => <span className="text-red-500">*</span>;

export default function ContactForm() {
    const [values, setValues] = useState({ first: '', last: '', email: '', company: '', designation: '', experience: '', city: '', message: '' });
    const [courses, setCourses] = useState<string[]>([]);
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
        const iti = intlTelInput(el, { initialCountry: 'in', separateDialCode: true });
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
    }, []);

    const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setValues(v => ({ ...v, [key]: e.target.value }));

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const digits = (phoneRef.current?.value || '').replace(/\D/g, '');

        let message = '';
        if (!values.first.trim()) message = 'Please enter your first name.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) message = 'Please enter a valid email address.';
        else if (digits.length < 7 || digits.length > 15) message = 'Please enter a valid phone number (7–15 digits).';
        else if (!values.company.trim()) message = 'Please enter your company.';
        else if (!values.designation.trim()) message = 'Please enter your designation.';
        else if (!values.experience.trim()) message = 'Please enter your years of experience.';
        else if (!values.city.trim()) message = 'Please enter your city.';
        else if (courses.length === 0) message = 'Please select at least one course.';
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
            <div className="mt-6 flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50/40 p-8 text-center" role="status">
                <FiCheckCircle className="text-4xl text-emerald-500" aria-hidden="true" />
                <p className="mt-4 text-lg font-bold text-gray-900">Thank you!</p>
                <p className="mt-1 max-w-sm text-sm text-gray-600">
                    Your message has been received. An advisor will get back to you within 24 hours on working days.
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
                acceptCharset="UTF-8"
                encType="multipart/form-data"
                target={ZOHO_SUBMIT_TARGET}
                className="mt-6 space-y-4"
            >
                <input type="hidden" name="zf_referrer_name" value={referrer} />
                <input type="hidden" name="zf_redirect_url" value="" />
                <input type="hidden" name="zc_gad" value="" />
                <input type="hidden" name="PhoneNumber_countrycodeval" value={dialCode} />

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="cf-first" className={LABEL}>First name <Req /></label>
                        <input id="cf-first" name="Name_First" value={values.first} onChange={set('first')} maxLength={255} autoComplete="given-name" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="cf-last" className={LABEL}>Last name</label>
                        <input id="cf-last" name="Name_Last" value={values.last} onChange={set('last')} maxLength={255} autoComplete="family-name" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="cf-email" className={LABEL}>Email <Req /></label>
                        <input id="cf-email" type="email" name="Email" value={values.email} onChange={set('email')} maxLength={255} autoComplete="email" placeholder="you@company.com" className={INPUT} />
                    </div>
                    {/* intl-tel-input wraps the input in .iti; stretch it to the column. */}
                    <div className="[&_.iti]:block [&_.iti]:w-full">
                        <label htmlFor="cf-phone" className={LABEL}>Phone <Req /></label>
                        <input ref={phoneRef} id="cf-phone" type="tel" name="PhoneNumber_countrycode" maxLength={20} autoComplete="tel" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="cf-company" className={LABEL}>Company <Req /></label>
                        <input id="cf-company" name="SingleLine" value={values.company} onChange={set('company')} maxLength={255} autoComplete="organization" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="cf-designation" className={LABEL}>Designation <Req /></label>
                        <input id="cf-designation" name="SingleLine1" value={values.designation} onChange={set('designation')} maxLength={255} autoComplete="organization-title" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="cf-experience" className={LABEL}>Years of experience <Req /></label>
                        <input id="cf-experience" name="SingleLine2" value={values.experience} onChange={set('experience')} maxLength={255} inputMode="numeric" className={INPUT} />
                    </div>
                    <div>
                        <label htmlFor="cf-city" className={LABEL}>City <Req /></label>
                        <input id="cf-city" name="SingleLine3" value={values.city} onChange={set('city')} maxLength={255} autoComplete="address-level2" className={INPUT} />
                    </div>
                </div>

                <fieldset>
                    <legend className={LABEL}>Courses interested in <Req /></legend>
                    <div className="flex flex-wrap gap-2">
                        {COURSES.map((c, i) => {
                            const checked = courses.includes(c);
                            return (
                                <label
                                    key={c}
                                    htmlFor={`cf-course-${i}`}
                                    className={`cursor-pointer select-none rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-blue ${checked ? 'border-brand-blue bg-brand-blue text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-brand-blue/40'}`}
                                >
                                    <input
                                        id={`cf-course-${i}`}
                                        type="checkbox"
                                        name="Checkbox"
                                        value={c}
                                        checked={checked}
                                        onChange={e => setCourses(prev => (e.target.checked ? [...prev, c] : prev.filter(x => x !== c)))}
                                        className="sr-only"
                                    />
                                    {c}
                                </label>
                            );
                        })}
                    </div>
                </fieldset>

                <div>
                    <label htmlFor="cf-message" className={LABEL}>Message</label>
                    <textarea id="cf-message" name="MultiLine" value={values.message} onChange={set('message')} maxLength={65535} rows={4} placeholder="Your message" className={`${INPUT} resize-y`} />
                </div>

                {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs font-medium text-red-700" role="alert">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-blue py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#2e0e75] disabled:opacity-70"
                >
                    {status === 'submitting' ? <FiLoader className="animate-spin" aria-hidden="true" /> : null}
                    {status === 'submitting' ? 'Sending…' : 'Send message'}
                    {status === 'idle' && <FiArrowRight aria-hidden="true" />}
                </button>
            </form>
            <iframe name={ZOHO_SUBMIT_TARGET} title="Contact form submission" hidden />
        </>
    );
}
