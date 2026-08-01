import { Milestone } from "@/components/Milestone";
import { roleToIcon } from "@/lib/role-icon";

function formatRange(start: string, end: string) {
  return `${start} — ${end}`;
}

export function RoleMilestone({
  role,
  company,
  location,
  start,
  end,
  bullets,
  emphasis,
}: {
  role: string;
  company: string;
  location: string | null;
  start: string;
  end: string;
  bullets: string[];
  emphasis?: "now" | "early";
}) {
  return (
    <Milestone
      title={`${role} · ${company}`}
      meta={`${formatRange(start, end)}${location ? ` · ${location}` : ""}`}
      bullets={bullets}
      iconName={roleToIcon(role)}
      emphasis={emphasis}
    />
  );
}
