import { Link } from "react-router-dom";

const cols = {
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Industries", to: "/industries" },
    { label: "Careers", to: "/jobs" },
    { label: "Contact", to: "/contact" },
  ],
  Services: [
    { label: "Permanent Staffing", to: "/services#permanent-staffing" },
    { label: "Contract Recruitment", to: "/services#contract-recruitment" },
    { label: "Bulk Hiring", to: "/services#bulk-hiring" },
    { label: "Background Checks", to: "/services#background-checks" },
    { label: "Training & Development", to: "/services#training-development" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-16">
        <div className="flex flex-col md:flex-row justify-start gap-16 lg:gap-24">

          {/* Brand */}
          <div className="md:max-w-sm lg:max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-9 w-9 rounded-lg bg-brand-gradient flex items-center justify-center shadow-sm flex-shrink-0">
                <span className="text-[10px] font-bold text-white tracking-wide">SSM</span>
              </div>
              <div>
                <p className="font-bold text-white text-sm leading-tight">SS Management Solutions</p>
                <p className="text-[11px] text-slate-400 leading-tight">Recruitment & Staffing</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-slate-400">
              A premier HR consulting and staffing firm with over a decade of experience
              connecting organisations with exceptional talent across India.
            </p>
            <div className="space-y-2 text-sm">
              <p>Kolhapur</p>
              <a href="tel:+919158043344" className="block hover:text-white transition-colors">+91 91580 43344</a>
              <a href="mailto:info@ssmanagement.in" className="block hover:text-white transition-colors">info@ssmanagement.in</a>
            </div>
          </div>

          {/* Links cluster */}
          <div className="flex flex-wrap gap-12 md:gap-16 lg:gap-20">
            {/* Company links */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Company</h4>
              <ul className="space-y-2.5">
                {cols.Company.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm hover:text-white transition-colors duration-150">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services links */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Services</h4>
              <ul className="space-y-2.5">
                {cols.Services.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm hover:text-white transition-colors duration-150">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-600">
          <p>© {year} SS Management Solutions. All rights reserved.</p>
          <a href="https://www.ssmanagement.in" className="hover:text-slate-400 transition-colors">www.ssmanagement.in</a>
        </div>
      </div>
    </footer>
  );
}
