import type { ReactNode } from "react";
import { BannersMock, BeforeAfter, CalendarMock, CatalogueMock, EditorMock, EmailMock, FlowMock, SearchMock, SocialMock, SpeedMock } from "./Panels";
import { Phones, StoreCollection, StoreHome, StoreProduct } from "./Storefront";

const B = ["fashion", "beauty", "audio", "home", "wellness", "jewellery"] as const;
type Shop = (typeof B)[number];
export type MockKey =
  | `${Shop}-desktop` | `${Shop}-product` | `${Shop}-phones`
  | "home-collection" | "beauty-beforeafter" | "editor" | "speed" | "search" | "catalogue" | "flow" | "calendar" | "banners" | "social" | "email";

const single: Record<string, () => ReactNode> = {
  "home-collection": () => <StoreCollection />,
  "beauty-beforeafter": () => <BeforeAfter />,
  editor: () => <EditorMock />,
  speed: () => <SpeedMock />,
  search: () => <SearchMock />,
  catalogue: () => <CatalogueMock />,
  flow: () => <FlowMock />,
  calendar: () => <CalendarMock />,
  banners: () => <BannersMock />,
  social: () => <SocialMock />,
  email: () => <EmailMock />,
};
export function MockByKey({ k }: { k: MockKey }) {
  if (single[k]) return <>{single[k]()}</>;
  const [brand, view] = k.split("-");
  if (view === "phones") return <Phones brand={brand} />;
  if (view === "product") return <StoreProduct brand={brand} />;
  return <StoreHome brand={brand} />;
}
