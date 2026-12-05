import { skills } from "../data";

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/5 py-10">
      <div className="flex w-max animate-marquee">
        {[...skills, ...skills].map((s, i) => (
          <span key={i} className="px-10 font-display text-3xl font-bold text-white/35 transition hover:text-white">{s}</span>
        ))}
      </div>
    </div>
  );
}
