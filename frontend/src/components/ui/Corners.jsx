// Four small corner brackets, like a camera viewfinder.
export default function Corners({ className = '' }) {
  const base = `absolute h-3 w-3 border-current opacity-70 ${className}`;
  return (
    <>
      <span className={`${base} left-4 top-4 border-l border-t`} />
      <span className={`${base} right-4 top-4 border-r border-t`} />
      <span className={`${base} bottom-4 left-4 border-b border-l`} />
      <span className={`${base} bottom-4 right-4 border-b border-r`} />
    </>
  );
}
