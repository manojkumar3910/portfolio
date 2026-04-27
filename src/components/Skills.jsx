import { motion } from "framer-motion";
import { skills } from "../data";
import { getTechIcon } from "../techIcons";
import SectionHeading from "./SectionHeading";

const categoryMeta = {
  "Languages":              { emoji: "⌨️",  accent: "#6366f1" },
  "Frameworks & Libraries": { emoji: "🧩",  accent: "#a855f7" },
  "Databases":              { emoji: "🗄️",  accent: "#06b6d4" },
  "Cloud & DevOps":         { emoji: "☁️",  accent: "#f97316" },
  "Data & BI":              { emoji: "📊",  accent: "#eab308" },
  "AI / Computer Vision":   { emoji: "🤖",  accent: "#ec4899" },
};

function TechPill({ name, delay }) {
  const tech = getTechIcon(name);
  const Icon = tech?.icon;
  const color = tech?.color ?? "#94a3b8";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.06, y: -2 }}
      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 hover:bg-white/7 transition-all duration-200 cursor-default"
    >
      {Icon ? (
        <Icon size={16} style={{ color, flexShrink: 0 }} />
      ) : (
        <span className="w-4 h-4 rounded-sm shrink-0" style={{ background: color }} />
      )}
      <span className="text-slate-300 text-xs font-medium whitespace-nowrap">{name}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="section-wrap">
        <SectionHeading label="Expertise" title="Skills & Technologies" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([category, items], i) => {
            const meta = categoryMeta[category] ?? { emoji: "🔧", accent: "#6366f1" };
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="gradient-border-card rounded-2xl p-5"
                style={{ borderTop: `2px solid ${meta.accent}30` }}
              >
                {/* Category header */}
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0"
                    style={{ background: `${meta.accent}18` }}
                  >
                    {meta.emoji}
                  </span>
                  <h3 className="text-white font-semibold text-sm">{category}</h3>
                </div>

                {/* Tech pills with logos */}
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, j) => (
                    <TechPill
                      key={skill}
                      name={skill}
                      delay={i * 0.06 + j * 0.04}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
