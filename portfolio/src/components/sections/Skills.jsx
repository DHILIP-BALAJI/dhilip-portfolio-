import { memo } from "react";
import { m } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";
import { skillCategories } from "../../data/skills";
import { fadeUp, viewportOnce } from "../../utils/motion";

function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Skills"
          title="Technologies I Work With"
          description="A curated stack of tools and frameworks I use to bring ideas to life."
        />

        <div className="grid gap-8 md:grid-cols-2 items-start">
          {skillCategories.map((category, catIndex) => (
            <m.div
              key={category.category}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: catIndex * 0.08 }}
            >
              <GlassCard>
                <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold text-white">
                  <span className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                  {category.category}
                  <span className="h-px flex-1 bg-gradient-to-l from-cyan-500/50 to-transparent" />
                </h3>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {category.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="hover-lift group flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/15 hover:bg-white/[0.06] hover:shadow-lg gpu-layer"
                      >
                        <div
                          className="flex h-14 w-14 items-center justify-center rounded-xl transition-[box-shadow] duration-300 group-hover:shadow-lg"
                          style={{
                            backgroundColor: `${skill.color}15`,
                            color: skill.color,
                          }}
                        >
                          <Icon className="text-2xl" />
                        </div>
                        <span className="text-center text-sm font-medium text-slate-300 group-hover:text-white">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
