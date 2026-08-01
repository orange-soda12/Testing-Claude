import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import projects from "@/data/projects.json";

type Project = {
  id: string;
  title: string;
  url: string;
  description: string;
  toolsUsed: string[];
  date: string;
};

export default function Builds() {
  const sorted = [...(projects as Project[])].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <main className="max-w-2xl mx-auto px-8 py-24">
      <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
        My AI Builds
      </h1>
      <p className="italic text-muted-foreground mb-12">
        A growing list of what I&apos;ve made and what I&apos;ve used.
      </p>

      {sorted.length === 0 ? (
        <p className="text-muted-foreground">More builds coming soon ✨</p>
      ) : (
        <div>
          {sorted.map((project, i) => (
            <div key={project.id}>
              {i > 0 && <hr className="border-secondary my-8" />}
              <h2 className="text-xl font-semibold text-foreground mb-1.5">
                {project.title}
              </h2>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                {project.url}
              </a>
              <p className="text-muted-foreground leading-relaxed mt-3 mb-2">
                {project.description}
              </p>
              <p className="italic text-sm text-muted-foreground">
                Tools I used: {project.toolsUsed.join(", ")}
              </p>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors mt-16"
      >
        <ArrowLeft size={16} />
        back to my journey
      </Link>
    </main>
  );
}
