import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data";
import { getTechIcon } from "../techIcons";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="section-wrap">
        <SectionHeading label="Portfolio" title="Featured Projects" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
              className="gradient-border-card rounded-2xl overflow-hidden group"
            >
              {/* Header gradient bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${proj.color}`} />

              <div className="p-6">
                {/* Category + year */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{proj.category}</span>
                  <span className="text-xs text-slate-600">{proj.year}</span>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-xl mb-3 group-hover:text-indigo-300 transition-colors duration-200 leading-tight">
                  {proj.name}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{proj.description}</p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {proj.highlights.slice(0, 3).map((h, j) => (
                    <li key={j} className="flex gap-2 text-slate-500 text-xs leading-relaxed">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${proj.color} shrink-0`} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Stack with logos */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {proj.stack.map((s) => {
                    const tech = getTechIcon(s);
                    const Icon = tech?.icon;
                    const color = tech?.color ?? "#94a3b8";
                    return (
                      <span
                        key={s}
                        title={s}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 hover:border-white/15 transition-colors duration-150"
                      >
                        {Icon && <Icon size={13} style={{ color, flexShrink: 0 }} />}
                        <span className="text-slate-400 text-xs">{s}</span>
                      </span>
                    );
                  })}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    <FiGithub size={15} />
                    <span>Source</span>
                  </a>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-indigo-400 text-sm transition-colors duration-200"
                  >
                    <FiExternalLink size={15} />
                    <span>View</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
