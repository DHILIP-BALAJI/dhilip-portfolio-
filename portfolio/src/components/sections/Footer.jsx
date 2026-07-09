import { memo } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { Link } from "react-scroll";
import { personalInfo } from "../../data/personal";
import { navLinks } from "../../data/navLinks";

const socialLinks = [
  { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: "Email" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-slate-950/80 px-6 py-12 backdrop-blur-xl lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-xl font-bold">
              <span className="gradient-text">{personalInfo.name}</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Full Stack Developer passionate about innovation, problem-solving,
              and building impactful IT solutions.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.id}
                    spy
                    smooth
                    offset={-80}
                    duration={600}
                    className="cursor-pointer text-sm text-slate-400 transition-colors hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hover-scale flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-400"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <Link to="home" spy smooth duration={600}>
            <button
              type="button"
              aria-label="Back to top"
              className="hover-scale flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-400"
            >
              <FaArrowUp />
            </button>
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
