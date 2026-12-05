import { journey } from "../data";
import Heading from "./Heading";

export default function Journey() {
  return (
    <section id="journey" className="py-24">
      <Heading small="Education & experience">My Journey So Far</Heading>
      {/* Staggered cards, demo jaisa */}
      <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {journey.map((j, i) => (
          <div key={j.title} className={`flex min-h-72 flex-col justify-between rounded-2xl border border-white/10 bg-linear-to-b from-white/[.06] to-brand/10 p-6 transition hover:border-brand ${i % 2 ? "lg:mt-14" : ""}`}>
            <span className="self-end text-2xl text-brand">↗</span>
            <div>
              <p className="text-sm text-brand">{j.note}</p>
              <h3 className="my-2 font-display text-2xl">{j.title}</h3>
              <p className="text-white/60">{j.place}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
