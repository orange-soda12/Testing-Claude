import type { ReactNode } from "react";

export function Path({ children }: { children: ReactNode }) {
  return (
    <section className="relative max-w-5xl mx-auto px-8 md:px-16 py-28">
      <div aria-hidden className="absolute inset-y-0 left-8 md:left-16 w-12 md:w-16 -z-0">
        <svg
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="roadGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-spring-green)" />
              <stop offset="50%" stopColor="var(--color-spring-yellow)" />
              <stop offset="100%" stopColor="var(--color-spring-green)" />
            </linearGradient>
            <filter id="roadGlow" x="-50%" y="-20%" width="200%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M50 0
               C 15 90, 85 170, 50 260
               C 15 350, 85 430, 50 520
               C 15 610, 85 690, 50 780
               C 25 850, 65 920, 50 1000"
            fill="none"
            stroke="url(#roadGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.55"
            filter="url(#roadGlow)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="relative flex flex-col gap-20 md:gap-28">{children}</div>
    </section>
  );
}
