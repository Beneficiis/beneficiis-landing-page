/** Seta dos botões de chamada (desliza no hover do elemento pai com `group`). */
export function ArrowIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-none transition-transform duration-400 ease-sublinhado group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
