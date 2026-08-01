import { ArrowUpRight } from "lucide-react";

export function Hero({
  name,
  headline,
  summary,
  linkedin,
}: {
  name: string;
  headline: string;
  summary: string;
  linkedin: string | null;
}) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div
        aria-hidden
        className="absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-spring-green/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-spring-yellow/25 blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto px-8 md:px-16 py-32 w-full text-center flex flex-col items-center">
        <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-6">
          Career Journey
        </p>
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-primary leading-[1.05] mb-8">
          {name}
        </h1>
        <p className="text-xl md:text-2xl font-medium text-foreground mb-6 max-w-2xl">
          {headline}
        </p>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mb-10">
          {summary}
        </p>

        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all"
          >
            Connect on LinkedIn
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>
    </section>
  );
}
