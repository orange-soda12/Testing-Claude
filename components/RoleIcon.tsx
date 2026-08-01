import {
  Megaphone,
  Palette,
  Code,
  TrendingUp,
  GraduationCap,
  Compass,
  LineChart,
  Stethoscope,
  Settings,
  Rocket,
  PenTool,
  Search,
  Sparkles,
  type LucideProps,
} from "lucide-react";
import type { RoleIconName } from "@/lib/role-icon";

const ICONS: Record<RoleIconName, React.ComponentType<LucideProps>> = {
  Megaphone,
  Palette,
  Code,
  TrendingUp,
  GraduationCap,
  Compass,
  LineChart,
  Stethoscope,
  Settings,
  Rocket,
  PenTool,
  Search,
  Sparkles,
};

export function RoleIcon({
  name,
  className,
  size = 28,
}: {
  name: RoleIconName;
  className?: string;
  size?: number;
}) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} size={size} strokeWidth={2} />;
}
