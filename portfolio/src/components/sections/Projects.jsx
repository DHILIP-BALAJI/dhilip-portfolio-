import { memo } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { m } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import { projects } from "../../data/projects";
import { fadeUp, viewportOnce } from "../../utils/motion";

function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          description="A selection of academic and technical projects showcasing my skills in IoT, networking, and software development."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <m.article
              key={project.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: index * 0.08 }}
              className="hover-lift group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-cyan-500/5 gpu-layer"
            >
              <div
                className={`relative flex h-52 items-center justify-center bg-gradient-to-br ${project.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
                <div
                  className="hover-scale relative z-10 flex px-6 py-3 items-center justify-center rounded-2xl border bg-white/10 backdrop-blur-md shadow-lg"
                  style={{
                    boxShadow: `0 10px 30px -10px ${project.accent}40`,
                    borderColor: `${project.accent}30`,
                  }}
                >
                  <span
                    className="text-2xl font-bold tracking-wide whitespace-nowrap"
                    style={{ color: project.accent }}
                  >
                    {project.imageLabel}
                  </span>
                </div>

                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                </div>
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-400">
                    {project.title}
                  </h3>
                  <span className="shrink-0 text-xs font-semibold text-cyan-400">
                    {project.year}
                  </span>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} color={project.accent}>
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.github && project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-scale inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-slate-300 transition-[border-color,background-color,color] duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}
                  {project.demo && project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-scale inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/80 to-blue-600/80 py-2.5 text-sm font-medium text-white transition-[background] duration-300 hover:from-cyan-500 hover:to-blue-600"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Projects);
