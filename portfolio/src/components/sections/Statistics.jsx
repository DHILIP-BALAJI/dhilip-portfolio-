import { memo } from "react";
import { m } from "framer-motion";
import AnimatedCounter from "../ui/AnimatedCounter";
import { statistics } from "../../data/stats";
import { fadeUp, viewportOnce } from "../../utils/motion";

function Statistics() {
  return (
    <section className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/5 via-violet-500/5 to-rose-500/5 backdrop-blur-xl gpu-layer"
        >
          <div className="grid grid-cols-2 gap-px bg-white/5 lg:grid-cols-4">
            {statistics.map((stat, index) => (
              <m.div
                key={stat.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative bg-slate-950/60 px-6 py-10 text-center transition-colors duration-300 hover:bg-slate-950/40 md:px-8 md:py-12"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <p className="gradient-text mb-2 text-4xl font-bold md:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm font-medium text-slate-400 md:text-base">
                  {stat.label}
                </p>
              </m.div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}

export default memo(Statistics);
