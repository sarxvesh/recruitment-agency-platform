import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/jobs", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (to) => to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300
        ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100" : "bg-white/[0.07] backdrop-blur-xl border-b border-white/15"}`}
        style={{ height: "var(--navbar-h)" }}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-8">

          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="h-9 w-9 rounded-lg bg-brand-gradient flex items-center justify-center shadow-sm">
              <span className="text-[10px] font-bold text-white tracking-wide leading-none">SSM</span>
            </div>
            <div>
              <p className={`text-sm font-bold leading-tight ${scrolled ? "text-slate-900" : "text-white"}`}>SS Management Solutions</p>
              <p className={`text-[11px] leading-tight ${scrolled ? "text-slate-500" : "text-white/70"}`}>Recruitment & Staffing</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors duration-150
                  ${isActive(to)
                    ? (scrolled ? "text-brand-700 bg-brand-50" : "text-white bg-white/10")
                    : (scrolled ? "text-slate-600 hover:text-slate-900 hover:bg-slate-50" : "text-white/80 hover:text-white hover:bg-white/10")}`}>
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block flex-shrink-0">
            <Link to="/contact" className={`text-sm py-2.5 px-5 ${scrolled ? "btn-primary" : "btn-white"}`}>
              Get in Touch →
            </Link>
          </div>

          {/* Mobile burger */}
          <button onClick={() => setMobileOpen(v => !v)}
            className={`md:hidden p-2 rounded-md transition ${scrolled ? "text-slate-600 hover:bg-slate-100" : "text-white hover:bg-white/10"}`}
            aria-label="Toggle menu">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div key="mob"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[68px] z-40 bg-white border-b border-slate-200 shadow-lg">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map(({ to, label }) => (
                <Link key={to} to={to}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${isActive(to) ? "text-brand-700 bg-brand-50" : "text-slate-700 hover:bg-slate-50"}`}>
                  {label}
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-slate-100">
                <Link to="/contact" className="btn-primary w-full justify-center mt-1">Get in Touch →</Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
