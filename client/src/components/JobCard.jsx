import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const typeColors = {
  "Full Time": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Part Time": "bg-sky-50 text-sky-700 border-sky-200",
  "Contract": "bg-amber-50 text-amber-700 border-amber-200",
  "Internship": "bg-violet-50 text-violet-700 border-violet-200",
};

export default function JobCard({ job, index = 0 }) {
  const typeClass = typeColors[job.jobType] ?? "bg-slate-50 text-slate-600 border-slate-200";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col card overflow-hidden"
    >
      {/* Top accent bar */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-brand-gradient scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
            {job.department}
          </span>
          {job.jobType && (
            <span className={`text-xs font-medium px-3 py-1 rounded-full border flex-shrink-0 ${typeClass}`}>
              {job.jobType}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-bold text-slate-900 text-lg group-hover:text-brand-700 transition-colors duration-150 leading-snug mb-4">
          {job.title}
        </h3>

        {/* Meta */}
        <div className="space-y-2 mb-5">
          {[
            { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z", text: job.location },
            { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", text: job.experienceRequired },
          ].filter(m => m.text).map((m, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-500 text-sm">
              <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={m.icon} />
              </svg>
              {m.text}
            </div>
          ))}
        </div>

        {/* Apply button */}
        <div className="mt-auto">
          <Link to={`/apply/${job._id}`}
            className="btn-primary w-full justify-center py-2.5">
            Apply Now →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
