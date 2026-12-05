
import { profile } from "../data";
import { FaReact, FaGithub, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

const socials = [
  { name: "GitHub", url: profile.github, icon: FaGithub },
  { name: "LinkedIn", url: profile.linkedin, icon: FaLinkedin },
  { name: "Instagram", url: profile.instagram, icon: FaInstagram },
  { name: "YouTube", url: profile.youtube, icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-5 pb-8 pt-16">

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]" />

      {/* Big Name */}
      <div className="relative flex items-center justify-center gap-3">
        <FaReact className="animate-[spin_12s_linear_infinite] text-4xl text-brand md:text-6xl" />
        <h2 className="outline-text select-none text-center font-display text-[16vw] font-bold leading-none">
          VanshVerma
        </h2>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-12 text-sm md:grid-cols-3">

        {/* Brand */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <FaReact className="animate-[spin_12s_linear_infinite] text-3xl text-brand" />
            <h4 className="font-display text-2xl">
              Vansh<span className="text-brand">.dev</span>
            </h4>
          </div>

          <p className="text-white/50">
            Full Stack Developer
          </p>

          <p className="mt-4 max-w-xs leading-7 text-white/40">
            Turning ideas into functional digital experiences
            with code, creativity and consistency.
          </p>
        </div>

        {/* Socials */}
        <div>
          <h4 className="mb-6 font-bold tracking-widest text-white">
            CONNECT WITH ME
          </h4>

          <div className="grid grid-cols-2 gap-4">
            {socials.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-white/50 transition hover:text-brand"
              >
                <Icon className="text-lg transition group-hover:scale-125" />
                <span>{name}</span>
                <HiArrowUpRight className="text-xs opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h4 className="mb-6 font-bold tracking-widest text-white">
            GET IN TOUCH
          </h4>

          <p className="text-white/50">
            {profile.phone}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="block break-all text-white/50 transition hover:text-brand"
          >
            {profile.email}
          </a>

          <p className="text-white/50">
            {profile.location}
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="relative mx-auto mt-16 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/30 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <p className="flex items-center gap-2">
          Built with
          <FaReact className="animate-[spin_12s_linear_infinite] text-base text-brand" />
          React.js
        </p>

        <a
          href="#home"
          className="transition hover:text-brand"
        >
          Back to top ↑
        </a>
      </div>

    </footer>
  );
}
