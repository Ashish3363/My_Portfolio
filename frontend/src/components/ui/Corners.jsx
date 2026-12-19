// Four small corner brackets, like a camera viewfinder.
export default function Corners({ className = '' }) {
  const base = `pointer-events-none absolute h-3 w-3 border-current opacity-70 ${className}`;
  return (
    <>
      <span className={`${base} left-2.5 top-2.5 border-l border-t sm:left-4 sm:top-4`} />
      <span className={`${base} right-2.5 top-2.5 border-r border-t sm:right-4 sm:top-4`} />
      <span className={`${base} bottom-2.5 left-2.5 border-b border-l sm:bottom-4 sm:left-4`} />
      <span className={`${base} bottom-2.5 right-2.5 border-b border-r sm:bottom-4 sm:right-4`} />
    </>
  );
}
