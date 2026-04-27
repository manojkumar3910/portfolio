import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personal } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="section-wrap flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} Manoj Kumar D. Built with React & Framer Motion.
        </p>
        <div className="flex items-center gap-4">
          {[
            { icon: FiGithub, href: personal.github },
            { icon: FiLinkedin, href: personal.linkedin },
            { icon: FiMail, href: `mailto:${personal.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-indigo-400 transition-colors duration-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
