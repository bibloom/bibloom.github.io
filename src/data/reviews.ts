import { site } from "./site";

/**
 * CLIENT REVIEWS
 * Genuine reviews only, in the client's own words. An excerpt must keep the meaning of the full review, and "renamed" marks a review where the client used her Fiverr name and Abibat is shown instead.
 * The first three appear on the homepage. All of them appear on the Reviews page.
 */
export type Review = {
  quote: string; who: string; job?: string; date?: string; score?: number; source: "Upwork" | "Fiverr"; link?: string;
  /** Days from order to delivery, as shown on the review. */
  days?: number;
  /** The client wrote her Fiverr name; Abibat is shown in its place, with a note under the review. */
  renamed?: boolean;
  /** The client's own words, when the quote above is a translation. */
  original?: { lang: string; name: string; text: string };
};

/** Upwork: from the founder's public work history. Fiverr: from review screenshots she supplied, 23 December 2026. */
export const reviews: Review[] = [
  { quote: "I made the right choice for choosing to work with Abibat.", who: "Upwork client", score: 5, source: "Upwork", link: site.upwork },
  { quote: "My social media account is now well setup and organized just the way I want and my ads is up and running.", who: "Upwork client", job: "Social media setup", date: "April 2025", score: 5, source: "Upwork", link: site.upwork },
  { quote: "She has done so much for me and still does and I can not thank her enough for all of her help.", who: "Upwork client", job: "Product optimization", date: "July 2024", score: 5, source: "Upwork", link: site.upwork },
  { quote: "We had the pleasure of working with Abibat on our website and we are very satisfied with the work. She faithfully turned our graphic design into a digital version, recreating the pages, content and structure on the site in line with the materials and directions we had given her. She always kept to the agreed timings and was extremely available and flexible, even when extra requests or changes came up during the project.",
    who: "Client in Switzerland", job: "Complete website", date: "September 2026", score: 5, source: "Fiverr", days: 4, renamed: true,
    original: { lang: "it", name: "Italian", text: "Abbiamo avuto il piacere di collaborare con Abibat per la realizzazione del nostro sito web e siamo molto soddisfatti del lavoro svolto. È riuscita a trasformare fedelmente in digitale quanto avevamo progettato a livello grafico, ricreando all’interno del sito pagine, contenuti e struttura in linea con i materiali e le indicazioni che le avevamo fornito. Ha sempre rispettato le tempistiche concordate e si è dimostrata estremamente disponibile e flessibile, anche quando durante il progetto sono emerse richieste aggiuntive o modifiche rispetto a quanto previsto inizialmente." } },
  { quote: "The dropdown menu issue was fixed perfectly. It was going behind the page content on certain pages, and the seller found the actual cause instead of making random changes. The header now works properly across the affected pages. Great job.",
    who: "Fiverr client", job: "Menu repair", date: "October 2026", score: 5, source: "Fiverr", days: 3 },
  { quote: "This is the third consultation I have asked her for. I think I will opt for hourly consulting because I get on well with her, above all for her politeness, and of course for her professionalism and her patience in meeting my needs. Really well done.",
    who: "Returning client in Spain", job: "Consultation", date: "December 2026", score: 5, source: "Fiverr", days: 3,
    original: { lang: "it", name: "Italian", text: "è la terza consulenza che le chiedo. penso che opterò per una consulenza oraria perchè mi trovo bene soprattutto per l'educazione, ovviamente per la professionilità e la pazienza nel venire incontro alle esigenze. Brava davvero" } },
  { quote: "Excellent service and a very professional experience. The seller handled my WordPress favicon request with great attention to detail, preserved my brand identity, and delivered exactly what I needed. Communication was clear, and the entire process was smooth. I'm pleased with the result and would gladly work with this seller again.",
    who: "Client in Germany", job: "WordPress favicon", date: "October 2026", score: 5, source: "Fiverr" },
  { quote: "I had lost hope of finding a gig I could be in tune with at work. With Abibat everything was perfect: simple in her language, patient, polite and, above all, professional.",
    who: "Returning client in Spain", job: "Consultation", date: "December 2026", score: 5, source: "Fiverr", days: 8, renamed: true,
    original: { lang: "it", name: "Italian", text: "ormai avevo perso le speranze di trovare un gig con il quale entrare in sintonia nel lavoro. Con Abibat è stato tutto perfetto, semplice nel linguaggio, paziente, educata e, soprattutto, professionale." } },
];

/** The founder's own totals across Fiverr, Upwork and direct clients, given 23 December 2026. Update as they grow. */
export const record: [string, string][] = [
  ["1,000+", "jobs on Fiverr, Upwork and direct"],
  ["400+", "five-star reviews"],
  ["5.5", "years of experience"],
];
