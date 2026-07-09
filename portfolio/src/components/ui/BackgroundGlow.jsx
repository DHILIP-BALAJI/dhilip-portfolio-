import { memo } from "react";

function BackgroundGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden gpu-layer" aria-hidden="true">
      <div className="glow-orb glow-orb-cyan absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="glow-orb glow-orb-violet absolute top-1/3 -right-32 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="glow-orb glow-orb-rose absolute -bottom-32 left-1/3 h-[400px] w-[400px] rounded-full bg-rose-500/10 blur-[120px]" />
    </div>
  );
}

export default memo(BackgroundGlow);
