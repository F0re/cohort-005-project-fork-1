export type Visitor = { role: string } | null;

export type LandingLink = { label: string; to: string };

export type LandingStatKey = "courses" | "categories" | "pace";

export type LandingStat = { key: LandingStatKey; value: string; label: string };

export type LandingCounts = { totalCourses: number; totalCategories: number };

function plural(count: number, one: string, many: string) {
  return count === 1 ? one : many;
}

export function heroActions(visitor: Visitor): {
  primary: LandingLink;
  secondary: LandingLink;
} {
  const primary = { label: "Browse courses", to: "/courses" };
  if (visitor) {
    return {
      primary,
      secondary: { label: "Go to dashboard", to: "/dashboard" },
    };
  }
  return {
    primary,
    secondary: { label: "Create a free account", to: "/signup" },
  };
}

export function stats({
  totalCourses,
  totalCategories,
}: LandingCounts): LandingStat[] {
  return [
    {
      key: "courses",
      value: String(totalCourses),
      label: plural(totalCourses, "published course", "published courses"),
    },
    {
      key: "categories",
      value: String(totalCategories),
      label: plural(totalCategories, "category", "categories"),
    },
    { key: "pace", value: "Self-paced", label: "Learn on your schedule" },
  ];
}

export function footerLinks(visitor: Visitor): LandingLink[] {
  const courses = { label: "Courses", to: "/courses" };
  if (visitor) {
    return [
      courses,
      { label: "Dashboard", to: "/dashboard" },
      { label: "Settings", to: "/settings" },
    ];
  }
  return [
    courses,
    { label: "Log in", to: "/login" },
    { label: "Sign up", to: "/signup" },
  ];
}
