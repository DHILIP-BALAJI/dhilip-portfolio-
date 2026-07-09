import { memo } from "react";
import { m } from "framer-motion";
import { FaGraduationCap, FaBullseye, FaUser, FaLanguage } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";
import { aboutContent } from "../../data/personal";
import { slideLeft, slideRight, fadeUp, viewportOnce } from "../../utils/motion";

function BulletList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section id="about" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="About Me"
          title="Crafting Digital Experiences"
          description="Get to know more about my journey, education, and aspirations."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <m.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <GlassCard className="h-full">
              <p className="mb-6 text-lg leading-relaxed text-slate-300">
                {aboutContent.intro}
              </p>

              {aboutContent.education.map((edu) => (
                <div key={edu.degree + edu.period} className="mb-6 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <FaGraduationCap className="text-xl" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-white">{edu.degree}</h3>
                    <p className="text-sm text-cyan-400">{edu.institution}</p>
                    <p className="text-sm text-slate-500">{edu.period}</p>
                    <p className="mt-2 text-sm text-slate-400">{edu.description}</p>
                  </div>
                </div>
              ))}

              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                  <FaBullseye className="text-xl" />
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-white">Area of Interest</h3>
                  <BulletList items={aboutContent.areasOfInterest} />
                </div>
              </div>

              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <FaUser className="text-xl" />
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-white">Personal Qualities</h3>
                  <BulletList items={aboutContent.personalQualities} />
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                  <FaLanguage className="text-xl" />
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-white">Languages</h3>
                  <ul className="space-y-2">
                    {aboutContent.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="flex items-start gap-2 text-sm text-slate-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>
                          <span className="text-slate-300">{lang.name}</span>
                          {" — "}
                          {lang.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          </m.div>

          <m.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <GlassCard className="h-full">
              <h3 className="mb-8 text-xl font-semibold text-white">My Journey</h3>
              <div className="relative space-y-0">
                {aboutContent.timeline.map((item, index) => (
                  <m.div
                    key={item.title + item.year}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="relative flex gap-6 pb-10 last:pb-0 gpu-layer"
                  >
                    {index < aboutContent.timeline.length - 1 && (
                      <div className="absolute left-[19px] top-10 h-[calc(100%-16px)] w-px bg-gradient-to-b from-cyan-500/50 to-transparent" />
                    )}

                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10">
                      <span className="text-xs font-bold text-cyan-400">
                        {item.year.slice(2)}
                      </span>
                    </div>

                    <div className="pt-1">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-cyan-400">
                        {item.year}
                      </span>
                      <h4 className="mb-1 font-semibold text-white">{item.title}</h4>
                      <p className="text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </m.div>
                ))}
              </div>
            </GlassCard>
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default memo(About);
