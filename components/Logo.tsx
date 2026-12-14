// Logotipo del manual de marca: símbolo de dos diagonales + «impulsodigital».
// No lleva color propio: hereda currentColor (grafito sobre claro, blanco sobre oscuro).
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-[22px] w-auto" />
      <span className="text-[22px] leading-none tracking-tight">
        <span className="font-bold">impulso</span>
        <span className="font-normal">digital</span>
      </span>
    </span>
  );
}

export function LogoMark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 50 30"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon points="15,0 31,0 16,30 0,30" />
      <polygon points="34,0 50,0 35,30 19,30" />
    </svg>
  );
}
