import Button from "./Button";
import Highlight from "./Highlight";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-20 text-center">
      <div className="glow absolute inset-0" />
      <div className="grid-lines absolute inset-0" />
      <div className="relative animate-rise">
        <p className="mb-5 tracking-wide text-brand">LEARN. BUILD. GROW.</p>
        <h1 className="mx-auto max-w-4xl font-display text-4xl leading-tight sm:text-6xl">
          Hi, I'm Vansh Verma, A <Highlight>MERN Stack</Highlight> Developer
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          BCA student from Meerut building responsive, full-stack web apps with React, Node.js and MongoDB.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="#projects">View Projects →</Button>
          <Button href="#contact" ghost>Hire Me ↗</Button>
        </div>
      </div>
    </section>
  );
}
