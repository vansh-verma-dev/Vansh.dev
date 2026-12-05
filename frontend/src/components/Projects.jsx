import projectsData from "../data";
import Heading from "./Heading";
import Button from "./Button";

const statusStyle = {
  Completed: "border-green-500/30 bg-green-500/10 text-green-400",
  "In Progress": "border-amber-500/30 bg-amber-500/10 text-amber-400",
};

function ProjectCard({ project, number }) {
  const { title, category, status, desc, tech, image, github, live } = project;

  return (
    <article className="group grid overflow-hidden rounded-3xl border border-white/10 bg-white/[.02] transition duration-500 hover:-translate-y-1 hover:border-brand/60 hover:shadow-2xl hover:shadow-brand/20 lg:grid-cols-2">
      {/* Left: image */}
      <div className="relative min-h-64 overflow-hidden bg-linear-to-br from-brand/30 via-[#1a0a05] to-black lg:min-h-[400px]">
        {image ? (
          <img
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-top transition duration-700 group-hover:scale-105"
          />
        ) : (
          <>
            <div className="grid-lines absolute inset-0" />
            <span className="absolute inset-0 flex items-center justify-center px-6 text-center font-display text-4xl font-bold transition duration-500 group-hover:scale-110 sm:text-5xl">
              {title}
            </span>
          </>
        )}

        <span
          className={`absolute left-5 top-5 rounded-full border px-3 py-1 text-xs font-bold backdrop-blur ${
            statusStyle[status] ?? "border-white/20 bg-black/50 text-white"
          }`}
        >
          ● {status}
        </span>
      </div>

      {/* Right: details */}
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm uppercase tracking-widest text-brand">{category}</p>
          <span className="outline-text font-display text-5xl font-bold">
            {String(number).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-2 font-display text-3xl sm:text-4xl">{title}</h3>
        <p className="mt-4 leading-relaxed text-white/60">{desc}</p>

        <ul className="my-7 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 transition hover:border-brand hover:text-brand"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          {live && (
            <Button href={live} target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </Button>
          )}
          {github && (
            <Button href={github} target="_blank" rel="noopener noreferrer" ghost>
              GitHub Code
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-[92%] max-w-7xl py-24">
      <Heading small="Featured work">Projects I Have Built</Heading>

      <div className="space-y-12">
        {projectsData.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>
    </section>
  );
}