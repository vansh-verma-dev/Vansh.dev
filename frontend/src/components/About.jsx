
import Heading from "./Heading";

const points = [
  {
    number: "01",
    title: "Frontend Development",
    text: "Building responsive, interactive and user-friendly interfaces using React.js, JavaScript and Tailwind CSS.",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend Development",
    text: "Developing secure REST APIs, authentication systems and scalable server-side applications.",
    tags: ["Node.js", "Express.js", "JWT"],
  },
  {
    number: "03",
    title: "Database Management",
    text: "Designing efficient database structures and managing application data with MongoDB and Mongoose.",
    tags: ["MongoDB", "Mongoose", "REST APIs"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-24"
    >
      <Heading small="Get to know me">About Me</Heading>

      <div className="grid gap-12 md:grid-cols-[1.2fr_.8fr] md:items-center">

        {/* Introduction */}
        <div>
          <p className="mb-5 text-2xl font-display leading-relaxed text-white md:text-3xl">
            I'm a{" "}
            <span className="text-brand">
              Full Stack Developer
            </span>{" "}
            passionate about building meaningful digital experiences.
          </p>

          <p className="leading-8 text-white/60">
            I'm Vansh Verma, a developer focused on the MERN stack.
            I enjoy transforming ideas into functional web applications
            by combining clean frontend interfaces with reliable backend
            systems.
          </p>

          <p className="mt-4 leading-8 text-white/60">
            From designing responsive user interfaces to developing
            REST APIs, authentication systems and database structures,
            I love exploring every part of the development process.
            I'm continuously learning, improving my problem-solving
            skills and building real-world projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Problem Solving", "Clean Code", "Continuous Learning"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm text-brand"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* Developer Highlights */}
        <div className="rounded-3xl border border-white/10 bg-white/[.03] p-7">
          <p className="mb-6 text-sm uppercase tracking-[.25em] text-brand">
            My Development Mindset
          </p>

          <div className="space-y-6">
            {[
              ["01", "Build with Purpose", "Creating applications that solve real problems."],
              ["02", "Think Full Stack", "Understanding both frontend and backend workflows."],
              ["03", "Keep Improving", "Learning new technologies and writing better code."],
            ].map(([number, title, text]) => (
              <div key={number} className="flex gap-4">
                <span className="font-display text-brand">
                  {number}
                </span>
                <div>
                  <h3 className="font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-white/50">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {points.map((point) => (
          <div
            key={point.number}
            className="group rounded-2xl border border-white/10 bg-white/[.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-brand/60 hover:bg-brand/[.04]"
          >
            <span className="text-sm text-brand">
              {point.number}
            </span>

            <h3 className="mb-3 mt-5 font-display text-2xl text-white">
              {point.title}
            </h3>

            <p className="min-h-20 leading-7 text-white/50">
              {point.text}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {point.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-white/[.06] px-3 py-1.5 text-xs text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
