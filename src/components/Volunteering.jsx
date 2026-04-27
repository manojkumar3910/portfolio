import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { volunteering } from "../data";
import SectionHeading from "./SectionHeading";

export default function Volunteering() {
  return (
    <section id="volunteering" className="py-24">
      <div className="section-wrap">
        <SectionHeading label="Giving Back" title="Volunteering" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {volunteering.map((vol, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="gradient-border-card rounded-2xl p-6"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
                  <FiHeart className="text-rose-400" size={17} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm leading-snug">{vol.role}</h3>
                  <p className="text-indigo-400 text-xs mt-0.5">{vol.org}</p>
                  <p className="text-slate-600 text-xs mt-0.5">{vol.period}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {vol.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-slate-400 text-sm leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose-500/70 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
