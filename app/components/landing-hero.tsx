import { Link } from "react-router";
import { ArrowRight, BookOpen, Clock, Layers } from "lucide-react";
import { Button } from "~/components/ui/button";
import type { LandingContent, LandingStatKey } from "~/modules/landing-page";

const statIcons: Record<LandingStatKey, typeof BookOpen> = {
  courses: BookOpen,
  categories: Layers,
  pace: Clock,
};

export function LandingHero({
  hero,
  stats,
}: Pick<LandingContent, "hero" | "stats">) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1fr_20rem] lg:items-center lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Courses for developers
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            Learn to code,
            <br />
            <span className="text-muted-foreground">at your own pace</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Structured courses built by experienced instructors. Track your
            progress, take quizzes, and build real-world skills.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to={hero.primary.to}>
                {hero.primary.label}
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={hero.secondary.to}>{hero.secondary.label}</Link>
            </Button>
          </div>
        </div>
        <LandingStats stats={stats} />
      </div>
    </section>
  );
}

function LandingStats({ stats }: Pick<LandingContent, "stats">) {
  return (
    <ul className="divide-y divide-border rounded-xl border border-border bg-muted/40">
      {stats.map((stat) => {
        const Icon = statIcons[stat.key];
        return (
          <li key={stat.key} className="flex items-center gap-4 p-5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-xl font-bold leading-tight">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
