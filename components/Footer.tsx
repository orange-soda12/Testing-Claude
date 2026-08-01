import { Mail, ArrowUpRight } from "lucide-react";

export function Footer({
  linkedin,
  github,
  email,
}: {
  linkedin: string | null;
  github: string | null;
  email: string | null;
}) {
  const links = [
    linkedin && { label: "LinkedIn", href: linkedin },
    github && { label: "GitHub", href: github },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="border-t border-secondary bg-spring-green-light/40">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          Built with care, one milestone at a time. 🌱
        </p>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {link.label}
              <ArrowUpRight size={14} />
            </a>
          ))}
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              <Mail size={14} />
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
