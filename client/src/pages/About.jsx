import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fu = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, delay, ease: "easeOut" },
});

const values = [
    { title: "Take Pride", desc: "In our brand, our colleagues, and every placement we make on your behalf." },
    { title: "Be Passionate", desc: "Delivering exceptional service is not optional — it is our standard." },
    { title: "Never Give Up", desc: "Complex briefs and difficult markets are where we add the most value." },
    { title: "Work as One", desc: "Client, consultant, and candidate — aligned toward a shared outcome." },
];



export default function About() {
    return (
        <div>
            {/* Hero */}
            <section className="relative bg-hero-gradient overflow-hidden py-24 md:py-32">
                <div className="absolute inset-0 dot-grid opacity-20" />
                <div className="relative max-w-7xl mx-auto px-6">
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                        className="flex items-center gap-3 mb-5">
                        <div className="h-px w-8 bg-white/40" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">About Us</span>
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                        className="heading-xl text-white max-w-3xl mb-5">
                        Who We Are
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-white/70 text-lg max-w-2xl leading-relaxed">
                        SS Management Solutions is a specialist recruitment and HR consulting firm,
                        built on the conviction that great organisations grow through great people.
                    </motion.p>
                </div>

            </section>

            {/* Our Story */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <motion.div {...fu()}>
                            <p className="section-label mb-3">Our Story</p>
                            <h2 className="heading-lg text-slate-900 mb-5">A Decade of Purposeful Hiring</h2>
                            <div className="space-y-4 text-slate-600 leading-relaxed text-justify">
                                <p>
                                    Founded in Kolhapur, SS Management Solutions began with a single focus:
                                    to bring genuine rigour to the recruitment process at a time when
                                    most agencies were competing on speed alone.
                                </p>
                                <p>
                                    Over more than a decade, we have grown from a local staffing firm into
                                    a trusted HR consultancy with a nationwide presence across India.
                                    What has not changed is our philosophy — every brief deserves a thorough
                                    understanding, every candidate deserves an honest assessment, and every client
                                    deserves a responsive, accountable partner.
                                </p>
                                <p>
                                    Today, SSM works with businesses ranging from high-growth startups to
                                    established multinationals, across industries as diverse as information technology,
                                    manufacturing, pharmaceuticals, and real estate.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div {...fu(0.12)} className="space-y-4">
                            {[
                                { num: "10+", label: "Years in recruitment" },
                                { num: "10+", label: "Industries served" },
                                { num: "Pan India", label: "Nationwide presence" },
                                { num: "500+", label: "Successful placements" },
                            ].map((stat, i) => (
                                <div key={i} className="card-flat p-6 flex items-center gap-6">
                                    <p className="text-3xl font-bold text-brand-700 w-20 flex-shrink-0">{stat.num}</p>
                                    <p className="text-slate-600 font-medium">{stat.label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="bg-slate-50 py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div {...fu()} className="text-center mb-12">
                        <p className="section-label mb-3">Our Values</p>
                        <h2 className="heading-lg text-slate-900 max-w-lg mx-auto">
                            The Principles Behind Every Engagement
                        </h2>
                    </motion.div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <motion.div key={v.title} {...fu(i * 0.08)} className="card p-7">
                                <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center mb-4 text-white text-sm font-bold">
                                    {String(i + 1).padStart(2, "0")}
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>



            {/* CTA */}
            <section className="bg-brand-600 py-16">
                <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="heading-md text-white mb-1">Ready to Work Together?</h2>
                        <p className="text-white/70 text-sm">Let's discuss your staffing needs.</p>
                    </div>
                    <div className="flex gap-4 flex-shrink-0">
                        <Link to="/contact" className="btn-white">Get in Touch →</Link>
                        <Link to="/services" className="btn-ghost-dark">Our Services</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
