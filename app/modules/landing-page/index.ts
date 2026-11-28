import { footerLinks, heroActions, stats } from "./lib/landing";
import type { LandingCounts, LandingLink, LandingStat } from "./lib/landing";

export type { LandingLink, LandingStat, LandingStatKey } from "./lib/landing";

export type LandingContent = {
  hero: { primary: LandingLink; secondary: LandingLink };
  stats: LandingStat[];
  footerLinks: LandingLink[];
};

export function landingContent(
  signedIn: boolean,
  counts: LandingCounts
): LandingContent {
  return {
    hero: heroActions(signedIn),
    stats: stats(counts),
    footerLinks: footerLinks(signedIn),
  };
}
