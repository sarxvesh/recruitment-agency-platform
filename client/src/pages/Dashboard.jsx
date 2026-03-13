import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import API from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Dashboard() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [deletingJobId, setDeletingJobId] = useState(null);

  const [jobForm, setJobForm] = useState({
    title: "", department: "", location: "",
    experienceRequired: "", description: "",
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      // Use admin endpoint to see ALL jobs (including closed)
      const jobsRes = await API.get("/jobs/admin/all");
      setJobs(jobsRes.data);
    } catch (error) {
      console.error("Jobs fetch error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      // Fallback to public endpoint if admin endpoint fails
      try {
        const jobsRes = await API.get("/jobs");
        setJobs(jobsRes.data);
      } catch (err) {
        console.error("Public jobs fetch also failed:", err);
      }
    }
    try {
      const appsRes = await API.get("/applications");
      setApplications(appsRes.data);
    } catch (error) {
      console.error("Applications fetch error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const handleChange = (e) => {
    setJobForm({ ...jobForm, [e.target.name]: e.target.value });
    setFormError("");
  };

  const resetForm = () => {
    setShowJobForm(false); setEditingJob(null); setFormError("");
    setJobForm({ title: "", department: "", location: "", experienceRequired: "", description: "" });
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    try {
      await API.post("/jobs", jobForm);
      resetForm();
      fetchData();
    } catch (error) {
      console.error("Create job error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      const msg = error.response?.data?.message || error.message || "Unknown error";
      setFormError(`Failed to create job: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setFormError("");
    setJobForm({
      title: job.title, department: job.department,
      location: job.location, experienceRequired: job.experienceRequired,
      description: job.description || "",
    });
    setShowJobForm(true);
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    try {
      await API.put(`/jobs/${editingJob._id}`, jobForm);
      resetForm();
      fetchData();
    } catch (error) {
      console.error("Update job error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      const msg = error.response?.data?.message || error.message || "Unknown error";
      setFormError(`Failed to update job: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    setDeletingJobId(jobId);
    try {
      await API.delete(`/jobs/${jobId}`);
      fetchData();
    } catch (error) {
      console.error("Delete job error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      setFormError("Failed to delete job: " + (error.response?.data?.message || error.message));
    } finally {
      setDeletingJobId(null);
    }
  };

  const handleToggleStatus = async (jobId) => {
    try {
      await API.patch(`/jobs/${jobId}/status`);
      fetchData();
    } catch (error) {
      console.error("Toggle status error:", error);
      alert("Failed to update status");
    }
  };

  if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><LoadingSpinner text="Loading dashboard..." /></div>;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-brand-gradient flex items-center justify-center shadow-sm">
              <span className="text-[10px] font-bold text-white tracking-wide">SSM</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 leading-tight">Admin Portal</p>
            </div>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/admin/applications" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Applications Database
            </Link>
            <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-md transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-6 border-brand-100">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-2">Active Roles</p>
            <p className="text-4xl font-extrabold text-slate-900">{jobs.filter(j => j.status === "active").length}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Total Applications</p>
            <p className="text-4xl font-extrabold text-slate-900">{applications.filter(a => a.type !== "enquiry").length}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Enquiries</p>
            <p className="text-4xl font-extrabold text-slate-900">{applications.filter(a => a.type === "enquiry").length}</p>
          </motion.div>
        </div>

        {/* Dashboard Actions */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="heading-md text-slate-900">Job Postings</h2>
          {!showJobForm && (
            <button onClick={() => { setShowJobForm(true); setFormError(""); }} className="btn-primary">
              + Post New Role
            </button>
          )}
        </div>

        {/* Job Form */}
        <AnimatePresence>
          {showJobForm && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="card p-8 mb-8 border-brand-200"
            >
              <h3 className="heading-md text-slate-900 mb-6">{editingJob ? "Edit Posting" : "Create New Job"}</h3>

              {formError && (
                <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm font-medium text-red-700">{formError}</p>
                </div>
              )}

              <form onSubmit={editingJob ? handleUpdateJob : handleCreateJob} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="input-label">Job Title *</label>
                    <input type="text" name="title" value={jobForm.title} onChange={handleChange} required className="input-field" placeholder="e.g. Senior Software Engineer" />
                  </div>
                  <div>
                    <label className="input-label">Department *</label>
                    <input type="text" name="department" value={jobForm.department} onChange={handleChange} required className="input-field" placeholder="e.g. Engineering" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="input-label">Location *</label>
                    <input type="text" name="location" value={jobForm.location} onChange={handleChange} required className="input-field" placeholder="e.g. Mumbai, India" />
                  </div>
                  <div>
                    <label className="input-label">Experience Required *</label>
                    <input type="text" name="experienceRequired" value={jobForm.experienceRequired} onChange={handleChange} required className="input-field" placeholder="e.g. 3-5 years" />
                  </div>
                </div>
                <div>
                  <label className="input-label">Description</label>
                  <textarea name="description" value={jobForm.description} onChange={handleChange} rows={4} className="input-field" placeholder="Full job description detailing responsibilities and requirements..." />
                </div>
                <div className="flex gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {editingJob ? "Updating..." : "Publishing..."}
                      </>
                    ) : (
                      editingJob ? "Update Role" : "Publish Job"
                    )}
                  </button>
                  <button type="button" onClick={resetForm} className="btn-outline">
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Jobs List */}
        {jobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center border-dashed">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <p className="font-bold text-slate-900 mb-1">No active roles</p>
            <p className="text-sm text-slate-500">You haven't posted any jobs yet.</p>
          </div>
        ) : (
          <>
            <div className="grid lg:grid-cols-2 gap-5">
              {jobs.map((job) => (
                <div key={job._id} className={`bg-white rounded-2xl border border-slate-200 p-6 flex flex-col ${job.status === "closed" ? "opacity-60" : ""}`} style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                  {/* Job Info */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-block px-2.5 py-1 bg-brand-50 text-brand-700 text-[10px] font-bold uppercase tracking-wider rounded-md">
                        {job.department}
                      </span>
                      <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md ${job.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                        }`}>
                        {job.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg leading-tight">{job.title}</h3>
                  </div>

                  <div className="space-y-1.5 mb-5 text-sm text-slate-500">
                    <p>📍 {job.location}</p>
                    <p>⏱️ {job.experienceRequired}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleEditJob(job)}
                      className="px-3 py-2 text-xs font-semibold rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleToggleStatus(job._id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg ${job.status === "active"
                        ? "text-amber-700 bg-amber-50 hover:bg-amber-100"
                        : "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                        }`}
                    >
                      {job.status === "active" ? "⏸ Close" : "▶ Reopen"}
                    </button>
                    <button
                      onClick={() => handleDeleteJob(job._id)}
                      disabled={deletingJobId === job._id}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg ml-auto ${deletingJobId === job._id
                          ? "text-slate-400 bg-slate-100 cursor-not-allowed"
                          : "text-red-700 bg-red-50 hover:bg-red-100"
                        }`}
                    >
                      {deletingJobId === job._id ? "Deleting..." : "🗑️ Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
