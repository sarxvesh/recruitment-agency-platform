import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import API from "../services/api";
import JobCard from "../components/JobCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");

  useEffect(() => {
    API.get("/jobs")
      .then(r => { setJobs(r.data); setFiltered(r.data); })
      .catch(() => setError("Unable to load positions. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let list = [...jobs];
    if (dept !== "All") list = list.filter(j => j.department === dept);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(j =>
        j.title?.toLowerCase().includes(q) ||
        j.location?.toLowerCase().includes(q) ||
        j.department?.toLowerCase().includes(q)
      );
    }
    setFiltered(list);
  }, [search, dept, jobs]);

  const departments = ["All", ...Array.from(new Set(jobs.map(j => j.department).filter(Boolean)))];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-hero-gradient overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-white/40" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">Careers</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl text-white max-w-2xl mb-5">
            Current Openings
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/70 text-lg max-w-xl leading-relaxed">
            Browse our active positions and submit your application.
            Our team reviews every application and responds within 3–5 business days.
          </motion.p>
        </div>

      </section>

      {/* Filter bar */}
      <div className="bg-white border-b border-slate-200 sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search by title, location or department…"
                className="input-field pl-10" />
            </div>
            <select value={dept} onChange={e => setDept(e.target.value)}
              className="input-field sm:w-52 cursor-pointer">
              {departments.map(d => (
                <option key={d} value={d}>{d === "All" ? "All Departments" : d}</option>
              ))}
            </select>
          </div>
          {!loading && !error && (
            <p className="mt-2 text-xs text-slate-400">
              {filtered.length} {filtered.length === 1 ? "position" : "positions"} found
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <section className="bg-slate-50 py-12 pb-24 min-h-[400px]">
        <div className="max-w-7xl mx-auto px-6">
          {loading && <div className="py-20"><LoadingSpinner text="Loading positions…" /></div>}

          {error && (
            <div className="max-w-md mx-auto card p-12 text-center mt-8">
              <p className="text-slate-900 font-semibold mb-2">Something went wrong</p>
              <p className="text-slate-500 text-sm mb-6">{error}</p>
              <button onClick={() => window.location.reload()} className="btn-primary mx-auto">Retry</button>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="max-w-md mx-auto card p-14 text-center mt-8">
              <p className="text-3xl mb-4">🔍</p>
              <h3 className="font-bold text-slate-900 mb-2">
                {jobs.length === 0 ? "No active openings" : "No results found"}
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                {jobs.length === 0
                  ? "We don't have active postings right now — please check back soon or send us your profile."
                  : "Try adjusting your search or clearing the department filter."}
              </p>
              {jobs.length === 0
                ? <Link to="/contact" className="btn-primary mx-auto">Send Your CV →</Link>
                : <button onClick={() => { setSearch(""); setDept("All"); }} className="btn-outline mx-auto">Clear Filters</button>
              }
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((job, idx) => <JobCard key={job._id} job={job} index={idx} />)}
            </div>
          )}
        </div>
      </section>

      {/* Open application CTA */}
      <section className="bg-white border-t border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="heading-md text-slate-900 mb-3">Don't See the Right Role?</h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
            Send us your CV and we'll keep you in mind for future opportunities that match your profile.
          </p>
          <Link to="/contact" className="btn-primary inline-flex">
            Send Your Profile →
          </Link>
        </div>
      </section>
    </div>
  );
}
