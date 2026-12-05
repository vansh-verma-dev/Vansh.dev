export default function Button({ children, ghost, ...props }) {
  const style = ghost
    ? "border border-white/15 hover:bg-white/10"
    : "bg-linear-to-r from-brand to-[#9c3d1b] shadow-lg shadow-brand/20 hover:shadow-brand/50";
  return (
    <a {...props} className={`inline-block rounded-xl px-7 py-3 font-bold transition hover:-translate-y-0.5 ${style}`}>
      {children}
    </a>
  );
}
