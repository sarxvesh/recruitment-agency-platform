import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import API from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

function UploadZone({ fileName, onFileChange }) {
  const [dragging, setDragging] = useState(false);
  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    onFileChange({ target: { files: e.dataTransfer.files } });
  };
  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`relative flex flex-col items-center justify-center gap-2 p-7 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-150
        ${dragging ? "border-brand-400 bg-brand-50"
          : fileName ? "border-emerald-300 bg-emerald-50"
            : "border-slate-200 bg-slate-50 hover:border-brand-300 hover:bg-brand-50/40"}`}>
      <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" onChange={onFileChange} required
        className="absolute inset-0 opacity-0 cursor-pointer" />
      {fileName ? (
        <>
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-emerald-700">{fileName}</p>
          <p className="text-xs text-slate-400">Click to replace</p>
        </>
      ) : (
        <>
          <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-sm font-medium text-slate-600">Drop your resume or <span className="text-brand-600">browse</span></p>
          <p className="text-xs text-slate-400">PDF, DOC, DOCX — max 5 MB</p>
        </>
      )}
    </div>
  );
}

export default function Apply() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [resume, setResume] = useState(null);
  const [fileName, setFileName] = useState("");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", industry: "", experience: "", location: "" });

  useEffect(() => {
    API.get(`/jobs/${jobId}`)
      .then(r => { setJob(r.data); setLoading(false); })
      .catch(() => { setError("Job not found"); setLoading(false); });
  }, [jobId]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = e => {
    const file = e.target.files[0]; if (!file) return;
    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) { alert("Please upload a PDF or Word document."); return; }
    if (file.size > 5 * 1024 * 1024) { alert("File must be under 5 MB."); return; }
    setResume(file); setFileName(file.name);
  };

  const handleSubmit = async e => {
    e.preventDefault(); setSubmitting(true); setError(null);
    const data = new FormData();
    data.append("jobId", jobId); data.append("resume", resume);
    Object.keys(form).forEach(k => data.append(k, form[k]));
    try { await API.post("/applications", data); setSuccess(true); }
    catch (err) { setError(err.response?.data?.message || "Submission failed. Please try again."); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><LoadingSpinner text="Loading…" /></div>;

  if (error && !job) return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="card p-12 text-center max-w-md">
        <p className="text-4xl mb-4">😕</p>
        <h2 className="heading-md text-slate-900 mb-3">Position Not Found</h2>
        <p className="text-slate-500 text-sm mb-6">This role may have been filled or the link is invalid.</p>
        <Link to="/jobs" className="btn-primary mx-auto">Browse All Openings →</Link>
      </div>
    </div>
  );

  return (
    <div>
      {/* Mini hero */}
      <section className="relative bg-hero-gradient py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-white/40 inline-block" />Apply for Position
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="heading-xl text-white mb-4">
            {job?.title}
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap gap-4 text-white/70 text-sm font-medium">
            {job?.department && <span>{job.department}</span>}
            {job?.location && <span>· {job.location}</span>}
            {job?.experienceRequired && <span>· {job.experienceRequired}</span>}
          </motion.div>
        </div>
      </section>

      {/* Form section */}
      <section className="bg-slate-50 py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[280px,1fr] gap-10 items-start">

            {/* Sidebar */}
            <div className="hidden lg:block sticky top-32">
              <div className="card-flat p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Position</p>
                <h3 className="font-bold text-slate-900 mb-5 leading-snug">{job?.title}</h3>
                {[
                  { label: "Department", value: job?.department },
                  { label: "Location", value: job?.location },
                  { label: "Experience", value: job?.experienceRequired },
                  { label: "Type", value: job?.jobType },
                ].filter(f => f.value).map(f => (
                  <div key={f.label} className="mb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">{f.label}</p>
                    <p className="text-sm text-slate-700">{f.value}</p>
                  </div>
                ))}
                {job?.description && (
                  <>
                    <div className="section-divider my-4" />
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">About the Role</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{job.description}</p>
                  </>
                )}
              </div>
              <Link to="/jobs" className="flex items-center gap-1.5 mt-3 text-xs text-slate-400 hover:text-brand-600 transition-colors">
                ← All openings
              </Link>
            </div>

            {/* Form OR Success Message */}
            {success ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}
                className="card p-10 md:p-14 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 rounded-full bg-brand-gradient flex items-center justify-center mx-auto mb-5 shadow-sm">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h2 className="heading-md text-slate-900 mb-3">Application Submitted</h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  Thank you for applying to <strong className="text-slate-800">{job?.title}</strong>.
                  We'll review your application and respond within 3–5 business days.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/jobs" className="btn-primary">Browse More →</Link>
                  <Link to="/" className="btn-outline">Back to Home</Link>
                </div>
              </motion.div>
            ) : (
              <div className="card p-8 md:p-10">
                <h2 className="heading-md text-slate-900 mb-1">Your Application</h2>
                <p className="text-slate-500 text-sm mb-8">Complete the form below and attach your resume to apply.</p>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                      className="mb-5 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div><label className="input-label">Full Name *</label>
                      <input name="fullName" type="text" required placeholder="Jane Smith" value={form.fullName} onChange={handleChange} className="input-field" /></div>
                    <div><label className="input-label">Email Address *</label>
                      <input name="email" type="email" required placeholder="jane@example.com" value={form.email} onChange={handleChange} className="input-field" /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div><label className="input-label">Phone Number *</label>
                      <input name="phone" type="tel" required placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} className="input-field" /></div>
                    <div><label className="input-label">Industry Sector *</label>
                      <input name="industry" type="text" required placeholder="e.g. Information Technology" value={form.industry} onChange={handleChange} className="input-field" /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div><label className="input-label">Years of Experience *</label>
                      <input name="experience" type="text" required placeholder="e.g. 5 years" value={form.experience} onChange={handleChange} className="input-field" /></div>
                    <div><label className="input-label">Preferred Location *</label>
                      <input name="location" type="text" required placeholder="e.g. Mumbai" value={form.location} onChange={handleChange} className="input-field" /></div>
                  </div>
                  <div>
                    <label className="input-label">Resume / CV *</label>
                    <UploadZone fileName={fileName} onFileChange={handleFile} />
                  </div>
                  <button type="submit" disabled={submitting || !resume}
                    className="btn-primary w-full justify-center py-3.5 mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
                    {submitting
                      ? <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>Submitting…</>
                      : "Submit Application →"}
                  </button>
                  <p className="text-xs text-slate-400 text-center">By submitting you agree to our terms and privacy policy.</p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
