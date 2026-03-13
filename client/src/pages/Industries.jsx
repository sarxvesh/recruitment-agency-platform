import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const industries = [
    {
        name: "Information Technology",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
        desc: "Software, IT services, SaaS, and digital transformation roles across seniority levels."
    },
    {
        name: "Automobile & Auto Ancillary",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>, // Represents supply chain/moving parts
        desc: "Engineering, production, quality, and supply-chain talent for OEMs and component manufacturers."
    },
    {
        name: "Construction & Infrastructure",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
        desc: "Project management, civil engineering, MEP, and planning roles for large-scale developments."
    },
    {
        name: "Engineering & Manufacturing",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
        desc: "Operations, maintenance, R&D, and technical leadership across discrete and process industries."
    },
    {
        name: "FMCG & Consumer Durables",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>,
        desc: "Sales, marketing, supply-chain, and category management for leading consumer brands."
    },
    {
        name: "Pharmaceutical & Chemicals",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
        desc: "Regulatory, R&D, production, and quality assurance for pharma and specialty chemical firms."
    },
    {
        name: "Power, Oil & Gas",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
        desc: "Engineering and technical personnel for conventional energy, renewables, and utilities."
    },
    {
        name: "Real Estate & Steel",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
        desc: "Business development, project, and technical roles across residential and commercial segments."
    },
    {
        name: "Telecom",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.906 14.142 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>,
        desc: "Network, product, and commercial talent for carriers, tower companies, and OEMs."
    },
    {
        name: "Media & Hospitality",
        icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
        desc: "Creative, operations, and management talent for hotels, production houses, and media groups."
    },
];

const fu = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5, delay, ease: "easeOut" },
});

export default function Industries() {
    return (
        <div>
            {/* Hero */}
            <section className="relative bg-hero-gradient overflow-hidden py-24 md:py-32">
                <div className="absolute inset-0 dot-grid opacity-20" />
                <div className="relative max-w-7xl mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                        className="flex items-center gap-3 mb-5">
                        <div className="h-px w-8 bg-white/40" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">Sectors We Serve</span>
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                        className="heading-xl text-white max-w-3xl mb-5">
                        Industries We Serve
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-white/70 text-lg max-w-2xl leading-relaxed">
                        Our consultants carry genuine domain knowledge across more than ten sectors,
                        enabling faster, better-calibrated placements in every engagement.
                    </motion.p>
                </div>


            </section>

            {/* Industry cards */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {industries.map((ind, i) => (
                            <motion.div key={ind.name} {...fu(i * 0.05)} className="card p-7 group">
                                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                                    {ind.icon}
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2 group-hover:text-brand-700 transition-colors duration-150">
                                    {ind.name}
                                </h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{ind.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Approach note */}
            <section className="bg-slate-50 py-20 border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div {...fu()}>
                            <p className="section-label mb-3">Our Approach</p>
                            <h2 className="heading-lg text-slate-900 mb-5">Sector Knowledge That Saves Time</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                Generic recruitment processes often fail at the brief stage — when a recruiter
                                without domain context asks surface-level questions and delivers misaligned candidates.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-8">
                                At SSM, our consultants are assigned to specific industry verticals. This means
                                the person working your brief understands the hierarchy, compensation norms,
                                and talent landscape in your sector before the search begins.
                            </p>
                            <Link to="/services" className="btn-outline">View Our Services →</Link>
                        </motion.div>
                        <motion.div {...fu(0.12)} className="grid grid-cols-2 gap-4">
                            {[
                                "Salary benchmarking by sector",
                                "Vertical-specialist consultants",
                                "Pre-qualified candidate pools",
                                "Faster time-to-shortlist",
                            ].map((pt, i) => (
                                <div key={i} className="card p-5 flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3 h-3 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <p className="text-sm font-medium text-slate-800 leading-snug">{pt}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-brand-600 py-16">
                <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="heading-md text-white mb-1">Looking for Talent in Your Sector?</h2>
                        <p className="text-white/70 text-sm">Our specialists are ready to begin your search.</p>
                    </div>
                    <Link to="/contact" className="btn-white flex-shrink-0">Get in Touch →</Link>
                </div>
            </section>
        </div>
    );
}
