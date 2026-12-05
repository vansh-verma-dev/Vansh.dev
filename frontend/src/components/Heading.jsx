export default function Heading({ small, children }) {
  return (
    <div className="mb-14 text-center">
      <p className="mb-3 text-sm uppercase tracking-widest text-brand">{small}</p>
      <h2 className="font-display text-3xl sm:text-5xl">{children}</h2>
    </div>
  );
}
