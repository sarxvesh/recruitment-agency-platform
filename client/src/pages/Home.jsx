import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import API from "../services/api";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "10+", label: "Industries Served" },
  { value: "500+", label: "Successful Placements" },
  { value: "Pan India", label: "Nationwide Presence" },
];

const testimonials = [
  { quote: "SSM fundamentally changed how we hire for mid-to-senior engineering roles. Their shortlisted candidates consistently hit the mark.", author: "Director of Engineering", company: "Multinational Auto OEM" },
  { quote: "Their speed without compromising quality is unmatched. We partnered for a rapid 50-person expansion and they delivered flawlessly.", author: "VP Operations", company: "Leading FMCG Brand" },
  { quote: "A true extension of our HR team. They understand our culture and only present candidates who align with our values and technical needs.", author: "Chief People Officer", company: "Global Tech Consultancy" },
];

const fu = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay, ease: "easeOut" },
});

export default function Home() {
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    API.get("/jobs")
      .then(res => setRecentJobs(res.data.slice(0, 3))) // Get newest 3 jobs
      .catch(() => { });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-hero-gradient overflow-hidden pt-32 pb-32">
        <div className="absolute inset-0 dot-grid opacity-20" />

        {/* Glow acccents */}
        <div className="absolute top-1/4 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2
                        bg-white/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-brand-400" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-300">Est. 2012</span>
            </div>

            <h1 className="heading-xl text-white mb-6">
              Empowering Growth Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-white">Exceptional Talent</span>.
            </h1>

            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
              A decade of precision recruitment. We connect ambitious organisations
              with the professionals required to lead, scale, and transform.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">Hire Talent →</Link>
              <Link to="/jobs" className="btn-ghost-dark">Find Jobs</Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative">
            <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">Cross-Industry Expertise</p>
                  <p className="text-white/60 text-sm">Active in IT, Engineering, Auto & more</p>
                </div>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-16 rounded-xl bg-white/5 border border-white/10 flex items-center px-4 gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/10" />
                    <div className="space-y-2 flex-1">
                      <div className="h-2 w-1/3 bg-white/20 rounded" />
                      <div className="h-2 w-1/4 bg-white/10 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 md:py-20 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((s, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-extrabold text-brand-700 tracking-tight mb-2">{s.value}</p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-slate-50 py-24 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fu()}>
            <p className="section-label mb-4">SS Management Solutions</p>
            <h2 className="heading-xl text-slate-900 mb-6">Recruitment Built on Rigour</h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              We don't just forward resumes. We provide a deeply consultative approach
              to hiring, ensuring that every placement we make strengthens your organisation.
              By understanding your culture, technical requirements, and long-term vision,
              we deliver candidates who are ready to perform from day one.
            </p>
            <Link to="/about" className="font-bold text-brand-600 hover:text-brand-700 transition-colors uppercase tracking-wider text-sm flex items-center justify-center gap-2">
              Discover Our Story
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Jobs (Restored) */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fu()} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label mb-3">Active Opportunities</p>
              <h2 className="heading-lg text-slate-900">Featured Roles</h2>
            </div>
            <Link to="/jobs" className="btn-outline">View All Positions →</Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentJobs.length > 0 ? (
              recentJobs.map((job, idx) => <JobCard key={job._id} job={job} index={idx} />)
            ) : (
              <div className="col-span-full py-12 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50">
                <p className="text-slate-500 text-sm">No active roles currently featured.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="bg-brand-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fu()}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-400 mb-3">Our Expertise</p>
              <h2 className="heading-lg text-white mb-6">Comprehensive Talent Solutions</h2>
              <p className="text-indigo-100 leading-relaxed mb-8">
                From securing an executive leader to executing high-volume project hiring,
                our services are designed to address the full spectrum of your workforce needs.
              </p>
              <ul className="space-y-4 mb-8">
                {["Permanent Staffing", "Contract & Project Resourcing", "Recruitment Drives", "Payroll & HR Consulting"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <span className="w-6 h-6 rounded-full bg-brand-500/30 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services" className="btn-primary border border-white/20">Explore Services →</Link>
            </motion.div>
            <motion.div {...fu(0.2)}>
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Corporate team collaboration"
                className="rounded-2xl shadow-2xl opacity-90 hover:opacity-100 transition-opacity" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials (Restored) */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fu()} className="text-center mb-16">
            <p className="section-label mb-3">Client Feedback</p>
            <h2 className="heading-lg text-slate-900">What Our Partners Say</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fu(i * 0.1)} className="card p-8 flex flex-col justify-between">
                <div>
                  <div className="text-brand-400 mb-6">
                    <svg className="w-10 h-10 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                    </svg>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-8 italic">"{t.quote}"</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.author}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">{t.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Action CTA */}
      <section className="bg-white py-24 text-center border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div {...fu()}>
            <h2 className="heading-xl text-slate-900 mb-6">Strengthen Your <span className="text-transparent bg-clip-text bg-brand-gradient">Workforce</span> Today.</h2>
            <p className="body-lead mb-10">
              Speak to our consultants about your immediate talent requirements and discover
              how our specialist approach reduces time-to-hire while improving retention.
            </p>
            <Link to="/contact" className="btn-primary">Schedule a Consultation →</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
