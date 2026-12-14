// Recurso gráfico del manual de marca: círculos concéntricos de línea fina.
export function Rings({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {[98, 84, 70, 56, 42].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} />
      ))}
    </svg>
  );
}
