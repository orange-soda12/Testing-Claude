import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RoleIcon } from "@/components/RoleIcon";
import { Dot } from "@/components/Dot";
import { FadeIn } from "@/components/motion/FadeIn";
import type { RoleIconName } from "@/lib/role-icon";

export function Milestone({
  title,
  meta,
  bullets,
  iconName,
  emphasis,
}: {
  title: string;
  meta: string;
  bullets: string[];
  iconName: RoleIconName;
  emphasis?: "now" | "early";
}) {
  const isNow = emphasis === "now";
  const isEarly = emphasis === "early";

  return (
    <FadeIn>
      <div className="relative flex gap-6 md:gap-8 pl-14 md:pl-20">
        <div className="absolute left-0 top-6">
          <Dot large={isNow} />
        </div>

        <Card
          className={`flex-1 border-0 ${
            isNow
              ? "ring-2 ring-primary/40 shadow-xl shadow-spring-green/15 scale-[1.02]"
              : "shadow-sm ring-1 ring-secondary"
          } ${isEarly ? "opacity-80" : ""}`}
        >
          <CardContent>
            <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-spring-green-light p-2.5 shrink-0">
                  <RoleIcon name={iconName} className="text-primary" size={26} />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
                    {meta}
                  </p>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {title}
                  </h3>
                </div>
              </div>

              {isNow && (
                <Badge className="bg-primary text-primary-foreground">
                  where I am now
                </Badge>
              )}
              {isEarly && (
                <Badge variant="secondary">my early career</Badge>
              )}
            </div>

            <ul className="space-y-1.5 mt-4 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
              {bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </FadeIn>
  );
}
