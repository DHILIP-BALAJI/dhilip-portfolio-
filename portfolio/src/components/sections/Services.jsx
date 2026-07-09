import { memo } from "react";
import { m } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { services } from "../../data/services";
import { fadeUp, viewportOnce } from "../../utils/motion";

function Services() {
  return (
    <section id="services" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Services"
          title="What I Can Do For You"
          description="End-to-end development services tailored to your project needs."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <m.div
                key={service.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{ delay: index * 0.08 }}
                className={`hover-lift group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${service.gradient} p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-white/20 hover:shadow-xl gpu-layer`}
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 blur-2xl transition-[background-color] duration-500 group-hover:bg-white/10" />

                <div
                  className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: service.iconColor, willChange: "transform" }}
                >
                  <Icon className="text-2xl" />
                </div>

                <h3 className="relative mb-3 text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="relative text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>

                <div className="relative mt-5 h-0.5 w-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-[width] duration-500 group-hover:w-full" />
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(Services);
