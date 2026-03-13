import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import API from "../services/api";

const fu = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, delay, ease: "easeOut" },
});

export default function Contact() {
    const [form, setForm] = useState({
        fullName: "", company: "", email: "", phone: "",
        enquiryType: "", message: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await API.post("/applications/enquiry", form);
            setSubmitted(true);
            setForm({ fullName: "", company: "", email: "", phone: "", enquiryType: "", message: "" });
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            {/* Hero */}
            <section className="relative bg-hero-gradient overflow-hidden py-24 md:py-32">
                <div className="absolute inset-0 dot-grid opacity-20" />
                <div className="relative max-w-7xl mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                        className="flex items-center gap-3 mb-5">
                        <div className="h-px w-8 bg-white/40" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">Get In Touch</span>
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                        className="heading-xl text-white max-w-2xl mb-5">
                        Let's Start a Conversation
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-white/70 text-lg max-w-xl leading-relaxed">
                        Whether you're looking to fill a role, explore career opportunities,
                        or simply learn more about our services — we'd love to hear from you.
                    </motion.p>
                </div>
            </section>

            {/* Main content */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-[1fr,1.5fr] gap-12 items-start">

                        {/* Left: Contact info */}
                        <motion.div {...fu()}>
                            <p className="section-label mb-3">Our Details</p>
                            <h2 className="heading-md text-slate-900 mb-6">SS Management Solutions</h2>

                            <div className="space-y-5 mb-8">
                                {[
                                    {
                                        icon: (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        ),
                                        label: "Address",
                                        value: "Kolhapur",
                                        href: null,
                                    },
                                    {
                                        icon: (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        ),
                                        label: "Phone",
                                        value: "+91 91580 43344",
                                        href: "tel:+919158043344",
                                    },
                                    {
                                        icon: (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        ),
                                        label: "Email (General)",
                                        value: "info@ssmanagement.in",
                                        href: "mailto:info@ssmanagement.in",
                                    },
                                    {
                                        icon: (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        ),
                                        label: "Email (Director)",
                                        value: "dinesh@ssmanagement.in",
                                        href: "mailto:dinesh@ssmanagement.in",
                                    },
                                    {
                                        icon: (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        ),
                                        label: "Website",
                                        value: "www.ssmanagement.in",
                                        href: "https://www.ssmanagement.in",
                                    },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-start gap-4">
                                        <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                                            {item.href
                                                ? <a href={item.href} className="text-sm text-slate-700 hover:text-brand-600 transition-colors">{item.value}</a>
                                                : <p className="text-sm text-slate-700 leading-relaxed">{item.value}</p>
                                            }
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                                <iframe
                                    title="SS Management Solutions - Kolhapur"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120000!2d74.15!3d16.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000c24ae203d%3A0x5df6575938995d2!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                                    width="100%"
                                    height="220"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </motion.div>

                        {/* Right: Enquiry form */}
                        <motion.div {...fu(0.12)} className="card p-8 md:p-10">
                            {submitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="heading-md text-slate-900 mb-2">Enquiry Submitted!</h3>
                                    <p className="text-slate-500 text-sm mb-6">
                                        Thank you for reaching out. One of our consultants will respond within one business day.
                                    </p>
                                    <button onClick={() => setSubmitted(false)} className="btn-outline">
                                        Send Another Enquiry
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="heading-md text-slate-900 mb-2">Send Us an Enquiry</h3>
                                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                                        Tell us about your requirement or career interest and one of our consultants
                                        will respond within one business day.
                                    </p>

                                    {error && (
                                        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-6">
                                            {error}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="input-label">Full Name *</label>
                                                <input type="text" name="fullName" value={form.fullName} onChange={handleChange}
                                                    required placeholder="Jane Smith" className="input-field" />
                                            </div>
                                            <div>
                                                <label className="input-label">Company / Organisation</label>
                                                <input type="text" name="company" value={form.company} onChange={handleChange}
                                                    placeholder="Acme Corp" className="input-field" />
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="input-label">Email Address *</label>
                                                <input type="email" name="email" value={form.email} onChange={handleChange}
                                                    required placeholder="jane@example.com" className="input-field" />
                                            </div>
                                            <div>
                                                <label className="input-label">Phone Number *</label>
                                                <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                                                    required placeholder="+91 98765 43210" className="input-field" />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="input-label">Enquiry Type *</label>
                                            <select name="enquiryType" value={form.enquiryType} onChange={handleChange}
                                                required className="input-field">
                                                <option value="">Select an option</option>
                                                <option>I need to hire talent</option>
                                                <option>I am looking for a job</option>
                                                <option>I want to learn about your services</option>
                                                <option>Other</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="input-label">Message *</label>
                                            <textarea name="message" value={form.message} onChange={handleChange}
                                                required rows={4} placeholder="Describe your requirement or enquiry..."
                                                className="input-field resize-none" />
                                        </div>

                                        <button type="submit" disabled={submitting}
                                            className="btn-primary w-full justify-center py-3.5 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                                            {submitting ? "Sending..." : "Send Enquiry →"}
                                        </button>

                                        <p className="text-xs text-slate-400 text-center">
                                            For job applications with a resume, please{" "}
                                            <Link to="/jobs" className="text-brand-600 hover:underline">visit our Careers page</Link>.
                                        </p>
                                    </form>
                                </>
                            )}
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
}
