// Sheryians jaisa selection box wala word
export default function Highlight({ children }) {
  const dot = "absolute size-1.5 bg-white";
  return (
    <span className="relative inline-block border border-brand/70 bg-brand/15 px-3">
      {children}
      <i className={`${dot} -left-1 -top-1`} />
      <i className={`${dot} -right-1 -top-1`} />
      <i className={`${dot} -left-1 -bottom-1`} />
      <i className={`${dot} -right-1 -bottom-1`} />
    </span>
  );
}
