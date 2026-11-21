import { Link } from "react-router-dom";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaArrowRight,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiPostman,
  SiJsonwebtokens,
  SiRedux,
  SiExcalidraw
} from "react-icons/si";
 

import { TbApi } from "react-icons/tb";

function Skill() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 />, color: "#f97316" },
    { name: "CSS3", icon: <FaCss3Alt />, color: "#3b9cf5" },
    { name: "JavaScript", icon: <FaJs />, color: "#facc15" },
    { name: "TypeScript", icon: <SiTypescript />, color: "#60a5fa" },
    { name: "React.js", icon: <FaReact />, color: "#61dafb" },
    { name: "Bootstrap", icon: <FaBootstrap />, color: "#a78bfa" },
    { name: "Tailwind", icon: <SiTailwindcss />, color: "#38bdf8" },
    { name: "Node.js", icon: <FaNodeJs />, color: "#6cc24a" },
    { name: "Express.js", icon: <SiExpress />, color: "#e5e7eb" },
    { name: "REST API", icon: <TbApi />, color: "#2dd4bf" },
    { name: "JWT", icon: <SiJsonwebtokens />, color: "#f472b6" },
    { name: "MongoDB", icon: <SiMongodb />, color: "#4ade80" },
    { name: "Mongoose", icon: <SiMongoose />, color: "#f87171" },
    { name: "MySQL", icon: <SiMysql />, color: "#38bdf8" },
    { name: "Git", icon: <FaGitAlt />, color: "#fb7185" },
    { name: "GitHub", icon: <FaGithub />, color: "#e5e7eb" },
    { name: "Figma", icon: <FaFigma />, color: "#c084fc" },
    { name: "Canva", icon: <SiExcalidraw />, color: "#00c4cc" },
    { name: "Postman", icon: <SiPostman />, color: "#fb923c" },
    { name: "Redux", icon: <SiRedux />, color: "#a78bfa" },

  ];

  return (
    <section
      className="relative w-full min-h-screen pt-28 pb-20 px-6 md:px-16 bg-gray-950 text-white overflow-hidden"
      id="Skill"
    >
      <style>{`
        .serif { font-family: 'Playfair Display', serif; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.15); }
        }
        .fade-up { opacity: 0; animation: fadeUp 0.8s ease forwards; }
        .glow { animation: glow 7s ease-in-out infinite; }

        .skill-box {
          transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease, background .3s ease;
        }
        .skill-box:hover {
          transform: translateY(-4px);
          border-color: var(--c);
          background: color-mix(in srgb, var(--c) 8%, rgba(255,255,255,0.03));
          box-shadow: 0 8px 30px color-mix(in srgb, var(--c) 35%, transparent);
        }
        .skill-box:hover .skill-icon {
          background: color-mix(in srgb, var(--c) 22%, transparent);
          transform: scale(1.1) rotate(-4deg);
        }
        .skill-icon { transition: transform .3s ease, background .3s ease; }
      `}</style>

      {/* Background glows */}
      <div className="glow absolute top-32 -right-24 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl"></div>
      <div
        className="glow absolute bottom-20 -left-24 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading */}
        <div className="mb-14">
          <p className="fade-up text-amber-400 font-semibold tracking-widest uppercase text-sm mb-3">
            My skills
          </p>
          <h2
            className="serif fade-up text-4xl md:text-6xl font-semibold leading-tight mb-4"
            style={{ animationDelay: "0.15s" }}
          >
            Tools I use to
            <br />
            <span className="italic text-amber-400">build things.</span>
          </h2>
          <p
            className="fade-up text-gray-400 max-w-xl leading-relaxed"
            style={{ animationDelay: "0.3s" }}
          >
            A complete MERN stack toolkit, from designing the interface to
            building APIs and storing data.
          </p>
        </div>

        {/* All skills in one grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="fade-up"
              style={{ animationDelay: `${0.4 + i * 0.05}s` }}
            >
              <div
                className="skill-box flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm cursor-default"
                style={{ "--c": skill.color }}
              >
                <span
                  className="skill-icon flex items-center justify-center w-11 h-11 rounded-lg text-2xl shrink-0"
                  style={{
                    color: skill.color,

                  }}
                >
                  {skill.icon}
                </span>
                <p className="text-sm md:text-base font-medium text-gray-200">
                  {skill.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            to="/Projects"
            className="fade-up group inline-flex items-center gap-2 bg-amber-400 text-gray-900 font-semibold px-6 py-3 rounded-full hover:bg-amber-300 transition"
            style={{ animationDelay: "1.5s" }}
          >
            See what I've built
            <FaArrowRight className="group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Skill;