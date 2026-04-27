import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiWhatsapp } from "react-icons/si";
import { personal } from "../data";
import SectionHeading from "./SectionHeading";

const contactItems = [
  { icon: FiMail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: FiPhone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: FiMapPin, label: "Location", value: personal.location, href: null },
];

const socialLinks = [
  { icon: FiGithub, label: "GitHub", href: personal.github },
  { icon: FiLinkedin, label: "LinkedIn", href: personal.linkedin },
];

export default function Contact() {
  const [showOptions, setShowOptions] = useState(false);
  return (
    <section id="contact" className="py-24">
      <div className="section-wrap">
        <SectionHeading label="Let's Connect" title="Get In Touch" />

        <div className="max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-slate-400 text-base leading-relaxed mb-12"
          >
            Open to full-time roles, freelance projects, and collaborations. Feel free to reach out.
          </motion.p>

          <div className="gradient-border-card rounded-2xl p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              {contactItems.map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/3 hover:bg-white/6 transition-colors duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <Icon className="text-indigo-400" size={20} />
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">{label}</p>
                    {href ? (
                      <a href={href} className="text-white text-sm font-medium hover:text-indigo-300 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-sm font-medium">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-white/5 mb-8" />

            {/* Social */}
            <div className="flex justify-center gap-4">
              {socialLinks.map(({ icon: Icon, label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-border-card text-slate-400 hover:text-white hover:border-indigo-500/30 transition-all duration-200 text-sm font-medium"
                >
                  <Icon size={16} />
                  {label}
                </motion.a>
              ))}
            </div>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-8 text-center relative"
            >
              <button
                onClick={() => setShowOptions(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-800/60 hover:-translate-y-0.5"
              >
                <FiMail size={17} />
                Send Me a Message
              </button>

              {/* Message Options Modal */}
              <AnimatePresence>
                {showOptions && (
                  <>
                    {/* Backdrop */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 bg-black/50 z-40"
                      onClick={() => setShowOptions(false)}
                    />
                    {/* Modal */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full mt-3 left-1/2 -translate-x-1/2 z-50 gradient-border-card rounded-xl p-3 min-w-[180px] shadow-xl"
                    >
                      <div className="flex flex-col gap-2">
                        {/* WhatsApp Option */}
                        <a
                          href={`https://wa.me/${personal.phone.replace(/\D/g, "")}?text=Hello%20Manoj`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setShowOptions(false)}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                        >
                          <SiWhatsapp className="text-green-400" size={18} />
                          <span className="text-white text-sm font-medium">WhatsApp</span>
                        </a>
                        {/* Email Option */}
                        <a
                          href={`mailto:${personal.email}`}
                          onClick={() => setShowOptions(false)}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                        >
                          <FiMail className="text-indigo-400" size={18} />
                          <span className="text-white text-sm font-medium">Email</span>
                        </a>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
