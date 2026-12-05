import { profile } from "../data";
import Button from "./Button";
import Highlight from "./Highlight";

export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-32 text-center">
      <div className="glow absolute inset-0" />
      <div className="relative">
        <h2 className="mx-auto max-w-4xl font-display text-3xl leading-snug sm:text-5xl">
          Let's Turn Your Idea Into A Real Product <br />With <Highlight>Vansh</Highlight>
        </h2>
        <div className="mt-10"><Button href={`mailto:${profile.email}`}>Get In Touch →</Button></div>
      </div>
    </section>
  );
}
