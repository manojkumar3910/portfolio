import { motion } from "framer-motion";
import { FiBook, FiAward } from "react-icons/fi";
import { education, certifications } from "../data";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="section-wrap">
        <SectionHeading label="Background" title="Education & Certifications" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Education */}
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
                  className="glass rounded-xl p-5 glow-card"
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

          {/* Certifications */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
              <FiAward className="text-indigo-400" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="glass rounded-xl p-5 glow-card flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                    <FiAward className="text-purple-400" size={18} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{cert.name}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Languages */}
            <h3 className="text-white font-semibold text-lg mt-8 mb-4">Languages</h3>
            <div className="flex gap-3">
              {[{ lang: "English", level: "Professional" }, { lang: "Tamil", level: "Native" }].map(({ lang, level }) => (
                <div key={lang} className="glass rounded-xl px-5 py-3 text-center">
                  <p className="text-white font-semibold text-sm">{lang}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
