import { Menu, Search, ShoppingBag, User } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { brands, shop, type Brand } from "./brands";

/** Wraps a mockup so screen readers get one description and not the pretend shop's text. */
export function Mock({ label, children, className = "", style }: { label: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div role="img" aria-label={label} className={`mk ${className}`} style={style}>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}
const head = (b: Brand): CSSProperties => ({ fontFamily: b.font, fontWeight: b.headWeight });
const btn = (b: Brand): CSSProperties => ({ background: b.accent, color: b.accentInk });

function Header({ b }: { b: Brand }) {
  return (
    <>
      <div className="sf-ann" style={btn(b)}>{b.announce}</div>
      <div className="sf-head">
        <b style={{ fontFamily: b.font, fontWeight: b.weight, fontSize: `${b.logoSize}cqw`, letterSpacing: b.logoSpace, lineHeight: 1 }}>{b.name}</b>
        <div className="sf-nav">{b.nav.map((n) => <span key={n}>{n}</span>)}</div>
        <div className="sf-ico"><Search /><User /><ShoppingBag /></div>
      </div>
    </>
  );
}
const Copy = ({ b }: { b: Brand }) => (
  <div className="copy" style={{ color: b.heroInk }}>
    <h4 style={head(b)}>{b.headline}</h4>
    <p className="sub">{b.sub}</p>
    <span className="sf-btn" style={btn(b)}>{b.cta}</span>
  </div>
);
function Grid({ b }: { b: Brand }) {
  return (
    <div className="sf-grid">
      {b.products.map((x) => (
        <div key={x.name}>
          <div className="im"><img src={shop(x.img)} alt="" loading="lazy" />{x.tag && <span className="sf-tag" style={btn(b)}>{x.tag}</span>}</div>
          <div className="cap"><span>{x.name}</span><b>{x.price}</b></div>
        </div>
      ))}
    </div>
  );
}

export function StoreHome({ brand, eager }: { brand: string; eager?: boolean }) {
  const b = brands[brand];
  const img = <img src={shop(`${b.key}-${b.layout === "overlay" ? "wide" : "hero"}`)} alt="" loading={eager ? "eager" : "lazy"} style={{ objectPosition: b.focus }} />;
  return (
    <Mock label={`Demonstration storefront for ${b.name}, a fictional brand: homepage with a large product image and the headline “${b.headline}”.`}>
      <div className="sf" style={{ background: b.bg, color: b.ink }}>
        <Header b={b} />
        {b.layout === "overlay"
          ? <div className="sf-hero sf-over">{img}<Copy b={b} /></div>
          : <div className={`sf-hero sf-split ${b.layout === "reverse" ? "rev" : ""}`} style={{ background: b.panel }}><Copy b={b} /><div className="mk-ph">{img}</div></div>}
        <div className="sf-row">
          <div className="sf-rowhead"><b style={head(b)}>{b.rowTitle}</b><span>View all</span></div>
          <Grid b={b} />
        </div>
      </div>
    </Mock>
  );
}

export function StoreProduct({ brand }: { brand: string }) {
  const b = brands[brand], d = b.detail;
  const main = b.products.find((x) => d.title.split(" ")[0].toLowerCase() === x.name.replace(/^\d\. /, "").split(" ")[0].toLowerCase()) ?? b.products[0];
  const rest = b.products.filter((x) => x !== main);
  return (
    <Mock label={`Demonstration product page for ${b.name}: ${d.title}, with options, details and related products.`}>
      <div className="sf" style={{ background: b.bg, color: b.ink }}>
        <Header b={b} />
        <div className="pp">
          <div className="th">{[main, ...rest].map((x) => <div key={x.name}><img src={shop(x.img)} alt="" loading="lazy" /></div>)}</div>
          <div className="main"><img src={shop(main.img)} alt="" loading="lazy" /></div>
          <div style={{ paddingLeft: "1.6cqw" }}>
            <h4 style={head(b)}>{d.title}</h4>
            <p style={{ fontSize: "2cqw", margin: ".9cqw 0 1.2cqw", fontWeight: 600 }}>{d.price}</p>
            <p style={{ fontSize: "1.4cqw", marginBottom: "1.6cqw" }}>{d.text}</p>
            <b>{d.optionLabel}</b>
            <div className="opts">{d.options.map((o, i) => <span key={o} style={i === (d.options.length > 3 ? 2 : 0) ? { ...btn(b), borderColor: b.accent } : { borderColor: "color-mix(in srgb, currentColor 35%, transparent)" }}>{o}</span>)}</div>
            <span className="sf-btn" style={{ ...btn(b), display: "block", textAlign: "center" }}>{d.button}</span>
            <dl>{d.rows.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</dl>
            <div style={{ borderTop: "1px solid color-mix(in srgb, currentColor 22%, transparent)", paddingTop: "1.2cqw" }}>
              <b>{d.extraTitle}</b>
              <div className="pair">{rest.map((x) => <div key={x.name}><img src={shop(x.img)} alt="" loading="lazy" /><span>{x.name.replace(/^\d\. /, "")}<br />{x.price}</span></div>)}</div>
            </div>
          </div>
        </div>
      </div>
    </Mock>
  );
}

export function StoreCollection() {
  const b = brands.home;
  const f: [string, string[]][] = [["Room", ["Living", "Bedroom", "Dining"]], ["Type", ["Seating", "Lighting", "Vases"]], ["Material", ["Wool", "Steel", "Stoneware"]], ["Colour", ["Oat", "Rust", "Chalk"]]];
  return (
    <Mock label="Demonstration collection page for Haldenn with filters for room, type, material and colour.">
      <div className="sf" style={{ background: b.bg, color: b.ink }}>
        <Header b={b} />
        <div className="sf-row" style={{ display: "grid", gridTemplateColumns: "15cqw 1fr", gap: "3cqw" }}>
          <div>{f.map(([t, o], i) => <div key={t} style={{ borderTop: "1px solid #e4d5c6", padding: "1.2cqw 0" }}><b>{t}</b>{o.map((x, j) => <p key={x} style={{ paddingTop: ".6cqw", display: "flex", gap: ".7cqw", alignItems: "center" }}><i style={{ width: "1.3cqw", height: "1.3cqw", border: "1px solid #8a6a55", background: i === 0 && j === 0 ? b.accent : "none" }} />{x}</p>)}</div>)}</div>
          <div><div className="sf-rowhead"><b>Living room</b><span>Sort: newest</span></div><Grid b={b} /></div>
        </div>
      </div>
    </Mock>
  );
}

export function PhoneHome({ brand, eager }: { brand: string; eager?: boolean }) {
  const b = brands[brand];
  return (
    <Mock label={`Demonstration mobile homepage for ${b.name}.`}>
      <div className="ph-s" style={{ background: b.bg, color: b.ink }}>
        <div className="bar"><span>9:41</span><span /></div>
        <div className="hd"><Menu /><b style={{ fontFamily: b.font, fontWeight: b.weight, fontSize: `${b.logoSize * 2.9}cqw`, letterSpacing: b.logoSpace, lineHeight: 1 }}>{b.name}</b><ShoppingBag /></div>
        <div className="hr"><img src={shop(`${b.key}-hero`)} alt="" loading={eager ? "eager" : "lazy"} style={{ objectPosition: b.phoneFocus }} /></div>
        <div className="cp"><h4 style={head(b)}>{b.headline}</h4><span className="cta" style={btn(b)}>{b.cta}</span></div>
        <div className="two">{b.products.slice(0, 2).map((x) => <div key={x.name}><div className="im"><img src={shop(x.img)} alt="" loading="lazy" /></div><p>{x.name}<br /><b>{x.price}</b></p></div>)}</div>
      </div>
    </Mock>
  );
}
export function PhoneProduct({ brand }: { brand: string }) {
  const b = brands[brand], d = b.detail;
  const main = b.products.find((x) => x.name.toLowerCase().includes(d.title.split(" ")[0].toLowerCase())) ?? b.products[0];
  return (
    <Mock label={`Demonstration mobile product page for ${b.name} with a fixed purchase button.`}>
      <div className="ph-s" style={{ background: b.bg, color: b.ink }}>
        <div className="bar"><span>9:41</span><span /></div>
        <div className="hd"><Menu /><b style={{ fontFamily: b.font, fontWeight: b.weight, fontSize: `${b.logoSize * 2.9}cqw`, letterSpacing: b.logoSpace, lineHeight: 1 }}>{b.name}</b><ShoppingBag /></div>
        <div className="hr" style={{ height: "94cqw" }}><img src={shop(main.img)} alt="" loading="lazy" /></div>
        <div className="cp" style={{ paddingBottom: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "3cqw" }}><h4 style={{ ...head(b), fontSize: "7.6cqw" }}>{d.title}</h4><b style={{ fontSize: "5cqw" }}>{d.price}</b></div>
          <p style={{ margin: "2.5cqw 0 3.5cqw" }}>{d.text}</p>
          <b>{d.optionLabel}</b>
          <div className="ops">{d.options.map((o, i) => <span key={o} style={i === 0 ? { ...btn(b), borderColor: b.accent } : { borderColor: "color-mix(in srgb, currentColor 35%, transparent)" }}>{o}</span>)}</div>
        </div>
        <div className="stick"><span className="cta" style={btn(b)}>{d.button}</span></div>
      </div>
    </Mock>
  );
}

export const Monitor = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`dv-mon ${className}`}><div className="scr">{children}</div><div className="neck" /><div className="foot" /></div>
);
export const Phone = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`dv-ph ${className}`}><div className="bz">{children}</div></div>
);
export const Phones = ({ brand, bg }: { brand: string; bg?: string }) => (
  <div className="grid grid-cols-2 items-start gap-[8%] px-[11%] pt-[9%]" style={{ background: bg ?? brands[brand].panel }}>
    <Phone><PhoneHome brand={brand} /></Phone>
    <Phone className="mt-[16%] -mb-[16%]"><PhoneProduct brand={brand} /></Phone>
  </div>
);
