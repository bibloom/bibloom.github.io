import { Monitor, Phone } from "./mocks/Storefront";

const files = import.meta.glob("../assets/work/*.webp", { eager: true, import: "default" }) as Record<string, string>;
/** Real client screenshots, kept in src/assets/work. */
export const work = (name: string) => files[`../assets/work/${name}.webp`];

export const Shot = ({ n, alt, eager, className = "w-full" }: { n: string; alt: string; eager?: boolean; className?: string }) => (
  <img src={work(n)} alt={alt} loading={eager ? "eager" : "lazy"} className={`block ${className}`} />
);

/** A live store on a monitor with its mobile version in front. */
export function StorePair({ id, name, eager, drift }: { id: "belle" | "preserve" | "tmy"; name: string; eager?: boolean; drift?: boolean }) {
  return (
    <div className="relative pr-[7%]">
      <Monitor><Shot n={`${id}-home`} alt={`${name} online store homepage on desktop`} eager={eager} className="aspect-[16/10] w-full object-cover object-top" /></Monitor>
      <Phone className={`absolute right-0 bottom-[3%] w-[24%] ${drift ? "drift" : ""}`}><Shot n={`${id}-mobile`} alt={`${name} online store on a phone`} eager={eager} /></Phone>
    </div>
  );
}

const accounts = [["aura", "Aura Threads, a clothing brand"], ["branches", "Branches Restaurant, Newcastle"], ["haven", "Haven, a privacy-first social app"], ["xplore", "XPLOREFW, a streetwear brand"]] as const;
/** Instagram accounts from the founder's social media client work. */
export const SocialWall = ({ count = 4, className = "" }: { count?: 2 | 3 | 4; className?: string }) => (
  <div className={`grid items-start gap-[3%] ${{ 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-2 gap-y-6 sm:grid-cols-4" }[count]} ${className}`}>
    {accounts.slice(0, count).map(([n, alt], i) => <Phone key={n} className={i % 2 ? "mt-[14%]" : ""}><Shot n={n} alt={`Instagram profile of ${alt}`} className="aspect-[9/17] w-full object-cover object-top" /></Phone>)}
  </div>
);
