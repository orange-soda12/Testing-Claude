import { Card, CardContent } from "@/components/ui/card";
import { RoleIcon } from "@/components/RoleIcon";
import { Dot } from "@/components/Dot";
import { FadeIn } from "@/components/motion/FadeIn";

export function AboutMilestone({
  summary,
  education,
}: {
  summary: string;
  education: Array<{
    school: string;
    degree: string | null;
    field: string | null;
    start: string | null;
    end: string | null;
  }>;
}) {
  return (
    <FadeIn>
      <div className="relative flex gap-6 md:gap-8 pl-14 md:pl-20">
        <div className="absolute left-0 top-6">
          <Dot />
        </div>

        <Card className="flex-1 border-0 shadow-sm ring-1 ring-secondary">
          <CardContent>
            <div className="flex items-center gap-3 mb-3">
              <div className="rounded-full bg-spring-yellow-light p-2.5 shrink-0">
                <RoleIcon name="Sparkles" className="text-primary" size={26} />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
                  The story so far
                </p>
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  About
                </h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {summary}
            </p>

            {education.length > 0 && (
              <ul className="space-y-1.5 text-sm text-muted-foreground border-t border-secondary pt-4">
                {education.map((edu, i) => (
                  <li key={i}>
                    {edu.degree ? `${edu.degree}${edu.field ? `, ${edu.field}` : ""} — ` : ""}
                    {edu.school}
                    {edu.end ? ` (${edu.start ? `${edu.start}–` : ""}${edu.end})` : ""}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </FadeIn>
  );
}
