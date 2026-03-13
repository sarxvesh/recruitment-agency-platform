import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  {
    id: "permanent-staffing",
    num: "01", title: "Permanent Staffing",
    desc: "Mid-to-senior hiring across functions and industries. We coordinate from brief to offer acceptance, ensuring every shortlisted candidate has been rigorously evaluated for skills, experience, and cultural alignment.",
  },
  {
    id: "contract-recruitment",
    num: "02", title: "Contract & Project Recruitment",
    desc: "Agile talent for defined timelines. From programme managers to functional specialists, we build project-ready teams with flexible engagement models adapted to your duration and budget.",
  },
  {
    id: "bulk-hiring",
    num: "03", title: "Sourcing & Bulk Hiring",
    desc: "High-volume pipelines executed with precision. We handle deep resume screening, contact validation, and candidate mobilisation — so your team only meets profiles worth interviewing.",
  },
  {
    id: "recruitment-drives",
    num: "04", title: "Recruitment Drives",
    desc: "End-to-end logistics for campus, walkin, and virtual hiring events. Scheduling, communication, candidate coordination, and post-drive reporting are all managed by our team.",
  },
  {
    id: "industry-analysis",
    num: "05", title: "Industry & Org Analysis",
    desc: "Data-informed HR planning. We deliver manpower surveys, salary benchmarking reports, and training need analyses to support your workforce strategy at every level.",
  },
  {
    id: "background-checks",
    num: "06", title: "Background Checks",
    desc: "Verification covering education, employment history, and professional references — conducted discreetly and reported clearly, with optional extended checks available on request.",
  },
  {
    id: "training-development",
    num: "07", title: "Training & Development",
    desc: "Bespoke learning programmes for junior and middle managers. Delivered on-site or off-site, our workshops focus on practical skills that translate directly to performance.",
  },
];

const process = [
  { num: "01", title: "Brief & Discover", desc: "We invest time upfront — understanding your role, team, culture, and timeline before a search begins." },
  { num: "02", title: "Search & Screen", desc: "Multi-channel sourcing followed by structured screening. Only evaluated profiles reach your desk." },
  { num: "03", title: "Shortlist & Align", desc: "Coordinated interviews, structured feedback, and offer negotiation — managed throughout." },
  { num: "04", title: "Close & Support", desc: "Joining confirmation, onboarding handoff, and post-placement follow-up to ensure a smooth start." },
];

const fu = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, delay, ease: "easeOut" },
});

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-hero-gradient overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-white/40" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">What We Offer</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl text-white max-w-3xl mb-5">
            HR Solutions Built for Results
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/70 text-lg max-w-2xl leading-relaxed mb-10">
            From single critical hires to large-scale recruitment drives — a full suite of
            staffing and HR services delivered with transparency and precision.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-wrap gap-4">
            <a href="#catalogue" className="btn-white">Explore Services →</a>
            <Link to="/contact" className="btn-ghost-dark">Get in Touch</Link>
          </motion.div>
        </div>

      </section>

      {/* Service cards */}
      <section id="catalogue" className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fu()} className="mb-12">
            <p className="section-label mb-3">Our Services</p>
            <h2 className="heading-lg text-slate-900 max-w-xl">
              A Complete Staffing & HR Partnership
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.article key={s.title} id={s.id} {...fu(i * 0.06)} className="card p-7 group relative overflow-hidden scroll-mt-24">
                {/* Accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-gradient scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300 rounded-l-2xl" />
                <span className="text-4xl font-bold text-brand-700/20 group-hover:text-brand-600 leading-none select-none mb-4 block transition-colors duration-300">{s.num}</span>
                <h3 className="font-bold text-slate-900 text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed text-justify">{s.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-50 py-20 md:py-28 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fu()} className="text-center mb-12">
            <p className="section-label mb-3">How We Work</p>
            <h2 className="heading-lg text-slate-900">Our Four-Step Process</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div key={p.title} {...fu(i * 0.08)} className="card p-7 relative">
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-slate-200 z-10" />
                )}
                <div className="w-10 h-10 rounded-full bg-brand-600 text-white text-sm font-bold flex items-center justify-center mb-5 shadow-sm">
                  {p.num}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="heading-md text-white mb-1">Ready to Start Your Search?</h2>
            <p className="text-white/70 text-sm">Share your requirement — we'll respond within 24 hours.</p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <Link to="/contact" className="btn-white">Contact Us →</Link>
            <Link to="/jobs" className="btn-ghost-dark">View Openings</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
