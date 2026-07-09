import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", hover = true, ...props }) {
  return (
    <motion.div
      className={`glass-card rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl ${
        hover ? "transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08]" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
