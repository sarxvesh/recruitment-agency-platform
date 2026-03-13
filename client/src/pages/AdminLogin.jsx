import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const response = await API.post("/auth/login", formData);
      localStorage.setItem("adminToken", response.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-3 mb-6 group">
            <div className="h-10 w-10 rounded-lg bg-brand-gradient flex items-center justify-center shadow-sm group-hover:opacity-90 transition-opacity">
              <span className="text-[11px] font-bold text-white tracking-wide leading-none">SSM</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-900 leading-tight">SS Management Solutions</p>
              <p className="text-[11px] text-slate-500 leading-tight uppercase tracking-wider">Admin Portal</p>
            </div>
          </Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="heading-md text-slate-900 mb-2">Welcome Back</h1>
            <p className="text-sm text-slate-500">Sign in to manage jobs and applications</p>
          </motion.div>
        </div>

        {/* Login Form */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-medium text-red-700">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="input-label">Email Address</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
                className="input-field" placeholder="admin@ssmanagement.in" />
            </div>

            <div>
              <label htmlFor="password" className="input-label">Password</label>
              <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required
                className="input-field" placeholder="••••••••" />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? (
                <><svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>Signing in...</>
              ) : "Sign In →"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <Link to="/" className="text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors">
              ← Back to main site
            </Link>
          </div>
        </motion.div>

        <p className="mt-8 text-center text-[11px] uppercase tracking-wider font-semibold text-slate-400">
          Authorized personnel only
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
