import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../../utils/motion";

function SectionHeader({ label, title, description }) {
  return (
    <motion.div
      className="mb-16 text-center gpu-layer"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {label && (
        <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          {label}
        </span>
      )}
      <h2 className="gradient-text mb-4 text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto max-w-2xl text-lg text-slate-400">{description}</p>
      )}
    </motion.div>
  );
}

export default memo(SectionHeader);
