import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiUser } from "react-icons/fi";
import { personal } from "../data";

const floatVariants = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent 70%)" }}
      />
      <motion.div
        variants={floatVariants}
        animate="animate"
        style={{ background: "radial-gradient(circle, #a855f7, transparent 70%)", animationDelay: "2s" }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-8 blur-3xl pointer-events-none"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="section-wrap relative z-10 pt-28 pb-16"
      >
        {/* Two-column layout: text left, image right */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">

          {/* Left — text content */}
          <div className="flex-1 text-center md:text-left">
            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-extrabold tracking-tight mb-3"
            >
              <span className="text-white">Hi, I'm </span>
              <span className="gradient-text">Manoj Kumar</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-slate-400 font-medium mb-4"
            >
              {personal.title}
            </motion.p>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center md:justify-start gap-1.5 text-slate-500 text-sm mb-6"
            >
              <FiMapPin className="text-indigo-400" />
              <span>{personal.location}</span>
            </motion.div>

            {/* Summary */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-base leading-relaxed mb-8 max-w-xl"
            >
              {personal.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-8">
              <a
                href="#projects"
                className="px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-800/60 hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-7 py-3 rounded-xl gradient-border-card text-white font-semibold hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                Get In Touch
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-3">
              {[
                { icon: FiGithub, href: personal.github, label: "GitHub" },
                { icon: FiLinkedin, href: personal.linkedin, label: "LinkedIn" },
                { icon: FiMail, href: `mailto:${personal.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-xl gradient-border-card flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/40 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — profile image */}
          <motion.div variants={itemVariants} className="shrink-0">
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-30 scale-110"
                style={{ background: "linear-gradient(135deg, #6366f1, #a855f7)" }}
              />
              {/* Gradient border */}
              <div
                className="relative w-52 h-52 md:w-64 md:h-64 rounded-full p-[3px]"
                style={{ background: "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)" }}
              >
                {/* Image slot — replace src with your photo path e.g. src="/profile.png" */}
                <div className="w-full h-full rounded-full overflow-hidden bg-[#13131f] flex items-center justify-center">
                  <img
                    src="/profile.png"
                    alt="Manoj Kumar D"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextSibling.style.display = "flex";
                    }}
                  />
                  {/* Fallback placeholder shown when image is missing */}
                  <div className="hidden w-full h-full flex-col items-center justify-center gap-2 text-slate-600">
                    <FiUser size={48} />
                    <span className="text-xs text-slate-700">Add profile.jpg<br />to /public folder</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-indigo-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
