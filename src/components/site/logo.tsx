export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="7" fill="currentColor" />
      <path d="M8 6h10l5 5v6.5a7 7 0 0 0-2-.3V12h-4V8H10v16h6.2a7 7 0 0 0 .9 2H8z" fill="#fff" />
      <circle cx="21" cy="22" r="4.2" fill="none" stroke="#3fbf7f" strokeWidth="2.2" />
      <path d="m24 25 3.5 3.5" stroke="#3fbf7f" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
