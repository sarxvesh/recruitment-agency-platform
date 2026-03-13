import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => { fetchApplications(); }, []);

  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
      }
    } finally { setLoading(false); }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const handleDownloadResume = async (applicationId) => {
    try {
      const response = await API.get(`/applications/${applicationId}/resume`, { responseType: "blob" });
      const blob = new Blob([response.data], { type: response.headers["content-type"] || "application/pdf" });
      const defaultFileName = `resume_${applicationId}.pdf`;

      // Try using the modern File System Access API for a "Save As" dialog
      if (window.showSaveFilePicker) {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: defaultFileName,
            types: [
              {
                description: "PDF Document",
                accept: { "application/pdf": [".pdf"] },
              },
            ],
          });
          const writable = await handle.createWritable();
          await writable.write(blob);
          await writable.close();
          // Successfully saved via picker, we're done
          return;
        } catch (pickerError) {
          // If user cancelled the picker (AbortError), do not fallback, just return
          if (pickerError.name === "AbortError") {
            return;
          }
          console.warn("showSaveFilePicker failed, falling back to standard download:", pickerError);
        }
      }

      // Fallback for browsers that don't support showSaveFilePicker (or if it failed, but wasn't aborted)
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", defaultFileName);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 404) {
        alert("No resume found for this application.");
      } else {
        alert("Failed to download resume");
      }
    }
  };

  const handleDeleteApplication = async (applicationId) => {
    try {
      await API.delete(`/applications/${applicationId}`);
      fetchApplications();
    } catch (error) {
      console.error("Delete App Error:", error);
      alert("Failed to delete application: " + (error.response?.data?.message || error.message));
    }
  };

  const filteredApplications = applications.filter((app) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      app.fullName.toLowerCase().includes(searchLower) ||
      app.email.toLowerCase().includes(searchLower) ||
      app.phone.toLowerCase().includes(searchLower) ||
      app.industry?.toLowerCase().includes(searchLower) ||
      app.jobId?.title?.toLowerCase().includes(searchLower)
    );
  });

  if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><LoadingSpinner text="Loading applications..." /></div>;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-brand-gradient flex items-center justify-center shadow-sm">
              <span className="text-[10px] font-bold text-white tracking-wide">SSM</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 leading-tight">Admin Portal</p>
            </div>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/admin/dashboard" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Job Management
            </Link>
            <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-md transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header & Search */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="heading-lg text-slate-900 mb-2">Applications Database</h1>
            <p className="text-slate-500 text-sm">Reviewing {filteredApplications.length} of {applications.length} total applications</p>
          </div>
          <div className="w-full md:w-[400px]">
            <div className="relative">
              <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input type="text" placeholder="Search by name, email, or role..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm bg-white shadow-sm" />
            </div>
          </div>
        </div>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <div className="card p-16 text-center border-dashed">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📥</span>
            </div>
            <p className="font-bold text-slate-900 mb-1">{searchTerm ? "No results found" : "No applications yet"}</p>
            <p className="text-sm text-slate-500">
              {searchTerm ? "Try adjusting your search terms." : "Applications will appear here once candidates apply."}
            </p>
            {searchTerm && (
              <button onClick={() => setSearchTerm("")} className="mt-4 text-sm font-bold text-brand-600 hover:text-brand-700 uppercase tracking-wider">
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((app) => (
              <motion.div key={app._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6 flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex flex-col mb-4">
                    <span className="inline-block px-2.5 py-1 bg-brand-50 border border-brand-100 text-brand-700 text-[10px] font-bold uppercase tracking-wider rounded-md mb-3 self-start">
                      Applied: {new Date(app.createdAt).toLocaleDateString()}
                    </span>
                    <h3 className="heading-sm text-slate-900 mb-1">{app.fullName}</h3>
                    <p className="text-sm font-semibold text-brand-600">Role: {app.jobId?.title || "(Job deleted)"}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-600 mt-6 pt-6 border-t border-slate-100">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Contact</p>
                      <p className="font-medium text-slate-900 truncate">{app.email}</p>
                      <p>{app.phone}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Location</p>
                      <p className="font-medium text-slate-900 truncate">{app.location}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Industry</p>
                      <p className="font-medium text-slate-900 truncate">{app.industry}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Experience</p>
                      <p className="font-medium text-slate-900 truncate">{app.experience}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col gap-3 md:border-l md:border-slate-100 md:pl-6 justify-center">
                  <button onClick={() => handleDownloadResume(app._id)} className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Resume
                  </button>
                  <button onClick={() => handleDeleteApplication(app._id)} className="btn-outline flex items-center justify-center gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
