export function Dot({ large = false }: { large?: boolean }) {
  const size = large ? "h-6 w-6" : "h-4 w-4";
  return (
    <span className="relative flex items-center justify-center shrink-0">
      <span
        aria-hidden
        className={`absolute rounded-full bg-gradient-to-br from-spring-green to-spring-yellow blur-md opacity-60 ${
          large ? "h-8 w-8" : "h-6 w-6"
        }`}
      />
      <span
        className={`relative rounded-full bg-gradient-to-br from-spring-green to-spring-yellow ring-4 ring-white shadow-sm ${size}`}
      />
    </span>
  );
}
