import { footerLinks, heroActions, stats } from "./lib/landing";
import type {
  LandingCounts,
  LandingLink,
  LandingStat,
  Visitor,
} from "./lib/landing";

export type { LandingLink, LandingStat, LandingStatKey } from "./lib/landing";

export type LandingContent = {
  hero: { primary: LandingLink; secondary: LandingLink };
  stats: LandingStat[];
  footerLinks: LandingLink[];
};

export function landingContent(
  visitor: Visitor,
  counts: LandingCounts
): LandingContent {
  return {
    hero: heroActions(visitor),
    stats: stats(counts),
    footerLinks: footerLinks(visitor),
  };
}
