/** Plain product pictures used inside the illustrations (no brand names). */
const files = import.meta.glob(["../../assets/shop/home-[123].webp", "../../assets/shop/jewellery-[123].webp", "../../assets/shop/audio-1.webp"], { eager: true, import: "default" }) as Record<string, string>;
export const shop = (name: string) => files[`../../assets/shop/${name}.webp`];
