/** Brand mark: invoice sheet + magnifier, brass lens ring (Direction B). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="16" fill="currentColor" />
      <path
        d="M10 8h8l4 4v5.2a6 6 0 0 0-1.8-.2V13h-3.5V9.8H11.8v12.4h4.6a6 6 0 0 0 .8 1.8H10z"
        fill="var(--primary-foreground, #fff)"
      />
      <circle
        cx="20.5"
        cy="21.5"
        r="3.6"
        fill="none"
        stroke="oklch(0.82 0.12 80)"
        strokeWidth="1.9"
      />
      <path
        d="m23.2 24.2 2.6 2.6"
        stroke="oklch(0.82 0.12 80)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
