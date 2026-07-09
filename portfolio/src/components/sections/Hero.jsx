import { memo } from "react";
import { m } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Link } from "react-scroll";
import Button from "../ui/Button";
import { personalInfo } from "../../data/personal";
import { staggerContainer, fadeUp } from "../../utils/motion";

const socialLinks = [
  { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: "Email" },
];

const skillColors = ["text-cyan-400", "text-violet-400", "text-emerald-400"];

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-16 lg:px-8"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <m.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <m.p
            variants={fadeUp}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400"
          >
            {personalInfo.role}
          </m.p>

          <m.h1
            variants={fadeUp}
            className="mb-4 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{personalInfo.name}</span>
          </m.h1>

          <m.p
            variants={fadeUp}
            className="mb-2 text-xl text-slate-300 md:text-2xl"
          >
            {personalInfo.tagline}
          </m.p>

          <m.p
            variants={fadeUp}
            className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-slate-400 lg:mx-0"
          >
            {personalInfo.description}
          </m.p>

          <m.div
            variants={fadeUp}
            className="mb-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Link to="contact" spy smooth offset={-80} duration={600}>
              <Button>Hire Me</Button>
            </Link>
            <Link to="services" spy smooth offset={-80} duration={600}>
              <Button variant="secondary">View Services</Button>
            </Link>
          </m.div>

          <m.div
            variants={fadeUp}
            className="flex items-center justify-center gap-5 lg:justify-start"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hover-scale flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl text-slate-400 backdrop-blur-sm transition-colors hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <Icon />
              </a>
            ))}
          </m.div>
        </m.div>

        <m.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative mx-auto flex justify-center lg:mx-0 gpu-layer"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="relative">
            <div className="avatar-glow absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/30 via-violet-500/20 to-rose-500/20 blur-2xl" />

            <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl shadow-cyan-500/10 md:h-80 md:w-80 lg:h-96 lg:w-96">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/10 via-violet-500/10 to-rose-500/10">
                <span className="gradient-text text-7xl font-bold md:text-8xl">
                  DB
                </span>
              </div>

              <div
                className="avatar-ring absolute inset-0 rounded-full border border-cyan-400/30"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent, rgba(6,182,212,0.3), transparent 30%)",
                }}
              />
            </div>

            {personalInfo.heroSkills.map((skill, index) => {
              const positions = [
                "absolute -right-4 top-8",
                "absolute -left-4 top-8",
                "absolute -right-16 top-1/2 -translate-y-1/2",
                "absolute -left-16 top-1/2 -translate-y-1/2",
                "absolute right-12 -bottom-2 md:-bottom-4",
                "absolute left-12 -bottom-2 md:-bottom-4",
              ];
              const floatClasses = [
                "float-up",
                "float-down",
                "float-up-slow",
                "float-down-slow",
                "float-up",
                "float-down",
              ];
              const colorClass = skillColors[index % skillColors.length];

              return (
                <div
                  key={skill}
                  className={`${positions[index] || "absolute"} ${floatClasses[index % floatClasses.length]} rounded-xl border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-xl gpu-layer`}
                >
                  <span className={`text-sm font-semibold ${colorClass}`}>{skill}</span>
                </div>
              );
            })}
          </div>
        </m.div>
      </div>
    </section>
  );
}

export default memo(Hero);
