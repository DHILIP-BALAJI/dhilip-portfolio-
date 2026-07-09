import { m } from "framer-motion";

const variants = {
  primary:
    "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40",
  secondary:
    "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:border-cyan-400/50 hover:bg-white/10",
  ghost: "text-slate-300 hover:text-cyan-400",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  ...props
}) {
  const base =
    "hover-scale inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-[box-shadow,border-color,background-color,color] duration-300";

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <m.a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
        {...props}
      >
        {children}
      </m.a>
    );
  }

  return (
    <m.button type="button" onClick={onClick} className={classes} {...props}>
      {children}
    </m.button>
  );
}
