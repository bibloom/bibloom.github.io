import { site } from "./site";

/**
 * CLIENT REVIEWS
 * Genuine reviews only, in the client's own words. An excerpt must keep the meaning of the full review.
 * Shown on the homepage under the hero. While the list is empty, the reviews block is hidden.
 */
export type Review = { quote: string; who: string; job: string; date: string; score?: number; source?: string; link?: string };

/** Taken from the founder's public Upwork work history, 23 December 2026. */
export const reviews: Review[] = [
  { quote: "My social media account is now well setup and organized just the way I want and my ads is up and running.", who: "Upwork client", job: "Social media setup", date: "April 2025", score: 5, source: "Upwork", link: site.upwork },
  { quote: "She has done so much for me and still does and I can not thank her enough for all of her help.", who: "Upwork client", job: "Product optimization", date: "July 2024", score: 5, source: "Upwork", link: site.upwork },
  { quote: "Great experience working with this freelancer.", who: "Upwork client", job: "Social media content and growth strategy", date: "September 2026", score: 5, source: "Upwork", link: site.upwork },
];
/** Completed jobs shown on the founder's Upwork profile, 23 December 2026. Update as it grows. */
export const completedJobs = 40;
