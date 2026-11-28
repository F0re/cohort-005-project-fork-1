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

/**
 * What the landing page says to this visitor: the hero's calls to action, the
 * stats beside it, and the footer links. A signed-in visitor is pointed at the
 * dashboard instead of the sign-up form.
 */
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
