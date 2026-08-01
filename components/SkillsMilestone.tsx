import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RoleIcon } from "@/components/RoleIcon";
import { Dot } from "@/components/Dot";
import { FadeIn } from "@/components/motion/FadeIn";

export function SkillsMilestone({ skills }: { skills: string[] }) {
  return (
    <FadeIn>
      <div className="relative flex gap-6 md:gap-8 pl-14 md:pl-20">
        <div className="absolute left-0 top-6">
          <Dot />
        </div>

        <Card className="flex-1 border-0 shadow-sm ring-1 ring-secondary">
          <CardContent>
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full bg-spring-green-light p-2.5 shrink-0">
                <RoleIcon name="Compass" className="text-primary" size={26} />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-muted-foreground">
                  What I bring
                </p>
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  Skills
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="rounded-full px-3.5 py-1.5 text-sm bg-spring-green-light text-secondary-foreground"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </FadeIn>
  );
}
