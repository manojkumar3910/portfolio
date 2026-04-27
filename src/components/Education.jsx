import { motion } from "framer-motion";
import { FiBook } from "react-icons/fi";
import { education } from "../data";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="section-wrap">
        <SectionHeading label="Background" title="Education" />

        <div>
          <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
            <FiBook className="text-indigo-400" />
            Academic Background
          </h3>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="gradient-border-card rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-white font-semibold text-sm mb-0.5">{edu.degree}</p>
                    <p className="text-indigo-400 text-xs font-medium">{edu.institution}</p>
                    <p className="text-slate-500 text-xs mt-1">{edu.period}</p>
                  </div>
                  <div className="shrink-0">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-10">
          <h3 className="text-white font-semibold text-lg mb-6">Languages</h3>
          <div className="flex gap-3">
            {[{ lang: "English", level: "Professional" }, { lang: "Tamil", level: "Native" }].map(({ lang, level }) => (
              <div key={lang} className="gradient-border-card rounded-xl px-5 py-3 text-center">
                <p className="text-white font-semibold text-sm">{lang}</p>
                <p className="text-slate-500 text-xs mt-0.5">{level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
