import { describe, it, expect } from "vitest";
import { landingContent } from "../index";

const counts = { totalCourses: 4, totalCategories: 5 };

describe("landingContent", () => {
  describe("for a visitor who is not signed in", () => {
    const content = landingContent(null, counts);

    it("offers browsing first and a free account second", () => {
      expect(content.hero).toEqual({
        primary: { label: "Browse courses", to: "/courses" },
        secondary: { label: "Create a free account", to: "/signup" },
      });
    });

    it("links the footer to courses, log in and sign up", () => {
      expect(content.footerLinks).toEqual([
        { label: "Courses", to: "/courses" },
        { label: "Log in", to: "/login" },
        { label: "Sign up", to: "/signup" },
      ]);
    });
  });

  describe("for a signed-in visitor", () => {
    const content = landingContent({ role: "student" }, counts);

    it("points the second call to action at the dashboard", () => {
      expect(content.hero.primary).toEqual({
        label: "Browse courses",
        to: "/courses",
      });
      expect(content.hero.secondary).toEqual({
        label: "Go to dashboard",
        to: "/dashboard",
      });
    });

    it("links the footer to courses, dashboard and settings", () => {
      expect(content.footerLinks).toEqual([
        { label: "Courses", to: "/courses" },
        { label: "Dashboard", to: "/dashboard" },
        { label: "Settings", to: "/settings" },
      ]);
    });
  });

  describe("stats", () => {
    it("shows the course and category counts, then the pace", () => {
      expect(landingContent(null, counts).stats).toEqual([
        { key: "courses", value: "4", label: "published courses" },
        { key: "categories", value: "5", label: "categories" },
        { key: "pace", value: "Self-paced", label: "Learn on your schedule" },
      ]);
    });

    it("uses the singular for a count of one", () => {
      const [courses, categories] = landingContent(null, {
        totalCourses: 1,
        totalCategories: 1,
      }).stats;
      expect(courses.label).toBe("published course");
      expect(categories.label).toBe("category");
    });

    it("uses the plural for a count of zero", () => {
      const [courses, categories] = landingContent(null, {
        totalCourses: 0,
        totalCategories: 0,
      }).stats;
      expect(courses).toMatchObject({ value: "0", label: "published courses" });
      expect(categories).toMatchObject({ value: "0", label: "categories" });
    });
  });
});
