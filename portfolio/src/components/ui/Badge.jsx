export default function Badge({ children, color }) {
  return (
    <span
      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm"
      style={color ? { borderColor: `${color}40`, color } : undefined}
    >
      {children}
    </span>
  );
}
