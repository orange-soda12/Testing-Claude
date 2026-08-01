import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Path } from "@/components/Path";
import { AboutMilestone } from "@/components/AboutMilestone";
import { RoleMilestone } from "@/components/RoleMilestone";
import { SkillsMilestone } from "@/components/SkillsMilestone";
import { Footer } from "@/components/Footer";
import resume from "@/data/resume.json";

export default function Home() {
  const experience = [...resume.experience].sort((a, b) =>
    b.start.localeCompare(a.start)
  );

  return (
    <>
      <Nav name={resume.name} />
      <Hero
        name={resume.name}
        headline={resume.headline}
        summary={resume.summary}
        linkedin={resume.links.linkedin}
      />
      <Path>
        <AboutMilestone summary={resume.summary} education={resume.education} />
        {experience.map((role, i) => (
          <RoleMilestone
            key={i}
            role={role.role}
            company={role.company}
            location={role.location}
            start={role.start}
            end={role.end}
            bullets={role.bullets}
            emphasis={(role as { emphasis?: "now" | "early" }).emphasis}
          />
        ))}
        <SkillsMilestone skills={resume.skills} />
      </Path>
      <Footer
        linkedin={resume.links.linkedin}
        github={resume.links.github}
        email={resume.links.email}
      />
    </>
  );
}
