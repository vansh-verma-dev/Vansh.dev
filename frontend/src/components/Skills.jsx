import { skills } from "../data";
import Heading from "./Heading";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24">
      <Heading small="My stack">Tools I Build With</Heading>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {skills.map((s) => (
          <div key={s} className="rounded-xl border border-white/10 bg-white/[.03] py-6 text-center font-medium transition hover:border-brand hover:bg-brand/10 hover:shadow-lg hover:shadow-brand/25">{s}</div>
        ))}
      </div>
    </section>
  );
}
