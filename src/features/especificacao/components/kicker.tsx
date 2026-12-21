export function Kicker({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-1 w-12 rounded-xs bg-destaque ${className}`.trim()}
    />
  );
}
