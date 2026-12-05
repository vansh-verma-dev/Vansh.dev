import { useState } from "react";

const links = ["About", "Skills", "Projects", "Journey", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/60 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-2xl font-bold">Vansh<span className="text-brand">.dev</span></a>
        <button className="text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? "✕" : "☰"}</button>
        <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-5 bg-black p-6 md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0`}>
          {links.map((l) => (
            <li key={l} className="flex items-center gap-5 text-sm font-medium">
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="transition hover:text-brand">{l}</a>
              <span className="hidden text-brand md:inline">•</span>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
