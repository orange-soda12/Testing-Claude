export type RoleIconName =
  | "Megaphone"
  | "Palette"
  | "Code"
  | "TrendingUp"
  | "GraduationCap"
  | "Compass"
  | "LineChart"
  | "Stethoscope"
  | "Settings"
  | "Rocket"
  | "PenTool"
  | "Search"
  | "Sparkles";

const CATEGORY_KEYWORDS: Array<{ icon: RoleIconName; keywords: string[] }> = [
  { icon: "Megaphone", keywords: ["marketing", "growth", "brand marketing", "communications"] },
  { icon: "Palette", keywords: ["design", "ux", "ui", "visual", "creative", "brand designer"] },
  { icon: "Code", keywords: ["engineer", "developer", "software", "technical", "programmer"] },
  { icon: "TrendingUp", keywords: ["sales", "account executive", "business development"] },
  { icon: "GraduationCap", keywords: ["teacher", "instructor", "education", "professor", "tutor"] },
  { icon: "Compass", keywords: ["product manager", "product owner", "product lead"] },
  { icon: "LineChart", keywords: ["finance", "analyst", "accounting", "investment"] },
  { icon: "Stethoscope", keywords: ["health", "clinical", "nurse", "medical", "doctor"] },
  { icon: "Settings", keywords: ["operations", "ops", "logistics", "support"] },
  { icon: "Rocket", keywords: ["founder", "startup", "ceo", "co-founder"] },
  { icon: "PenTool", keywords: ["writer", "writing", "content", "editor", "copywriter"] },
  { icon: "Search", keywords: ["research", "researcher", "analyst"] },
];

export function roleToIcon(role: string): RoleIconName {
  const normalized = role.toLowerCase();
  for (const { icon, keywords } of CATEGORY_KEYWORDS) {
    if (keywords.some((keyword) => normalized.includes(keyword))) {
      return icon;
    }
  }
  return "Sparkles";
}
