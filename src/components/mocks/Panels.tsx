import { Check, ChevronsLeftRight, Clock, Mail, Play, Search, ShoppingCart, TriangleAlert, UserRound } from "lucide-react";
import { useState } from "react";
import { shop } from "./brands";
import { Mock, StoreHome } from "./Storefront";

/* ---------- Redesign: old and new storefront with a draggable divider ---------- */
function OldStore() {
  return (
    <Mock label="Demonstration of a crowded, inconsistent skincare homepage before redesign.">
      <div className="old">
        <div style={{ background: "#d61f69", color: "#ff0", textAlign: "center", fontSize: "1.3cqw", padding: ".5cqw", fontWeight: 700 }}>*** SALE *** SALE *** CODE GLOW10 *** FREE GIFT ***</div>
        <div style={{ background: "#7a5fa3", color: "#fff", textAlign: "center", fontSize: "1.1cqw", padding: ".5cqw" }}>Follow us! Join our group! New arrivals every Friday!!</div>
        <div style={{ textAlign: "center", padding: "1cqw" }}><b style={{ fontFamily: "'Times New Roman',serif", fontSize: "3.6cqw", color: "#7a5fa3" }}>MIREFA <i style={{ fontSize: "1.6cqw" }}>skin care store</i></b></div>
        <div style={{ borderBlock: "1px solid #bbb", padding: ".7cqw 1cqw", fontSize: "1.02cqw", display: "flex", flexWrap: "wrap", gap: ".4cqw 1.5cqw", justifyContent: "center" }}>{["HOME", "Shop All", "Serums", "SERUM SETS", "Creams", "Cream (New)", "Body", "Best sellers", "SALE", "Gift Cards", "About", "FAQ", "Contact Us", "Blog", "Track order", "Wholesale"].map((x) => <span key={x}>{x}</span>)}</div>
        <div style={{ position: "relative", height: "24cqw", background: "#cfe3e8" }}>
          <img src={shop("beauty-hero")} alt="" style={{ filter: "saturate(.55) hue-rotate(150deg) brightness(1.02)", objectPosition: "50% 70%" }} />
          <div style={{ position: "absolute", left: "8cqw", top: "3cqw", textAlign: "center", color: "#fff", textShadow: "0 0 .6cqw #333", width: "42cqw" }}><p style={{ fontFamily: "'Times New Roman',serif", fontStyle: "italic", fontSize: "3cqw" }}>Welcome To Our Store</p><p style={{ fontSize: "1.3cqw" }}>The best quality skin care products for all your needs at the best price</p><span style={{ background: "#0a8f3c", padding: ".7cqw 1.5cqw", fontSize: "1.2cqw", borderRadius: "3cqw", display: "inline-block", marginTop: "1cqw" }}>CLICK HERE</span> <span style={{ background: "#d61f69", padding: ".7cqw 1.5cqw", fontSize: "1.2cqw" }}>Shop Now &gt;&gt;</span></div>
          <div style={{ position: "absolute", right: "2cqw", top: "2cqw", background: "#ff0", color: "#d61f69", borderRadius: "50%", width: "10cqw", height: "10cqw", display: "grid", placeItems: "center", fontWeight: 700, fontSize: "1.7cqw", textAlign: "center", transform: "rotate(12deg)" }}>UP TO 50% OFF</div>
        </div>
        <p style={{ textAlign: "center", fontSize: "2cqw", padding: "1.2cqw", color: "#7a5fa3", fontWeight: 700 }}>~ FEATURED PRODUCTS ~</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "1.4cqw", padding: "0 3cqw 2cqw", fontSize: "1.05cqw", textAlign: "center" }}>
          {[["beauty-1", "SERUM-REPAIR 30ml (NEW)", "$38.00", "4/5", "#fff"], ["beauty-2", "Cream", "32", "1/1", "#e7f2e4"], ["beauty-3", "gel cleanser tube face wash best", "$22", "4/6", "#fff"], ["beauty-2", "Barrier cream copy", "$32.00", "4/3", "#f3e6ff"], ["beauty-1", "Serum Repair 50 ML", "Sold out", "1/1", "#fff"]].map(([i, n, pr, r, bg], k) => (
            <div key={k} style={{ border: k % 2 ? "2px solid #7a5fa3" : "1px solid #ccc", padding: ".6cqw", background: bg }}><div style={{ aspectRatio: r, overflow: "hidden" }}><img src={shop(i)} alt="" /></div><p>{n}</p><p style={{ color: "red" }}>{pr}</p><span style={{ background: ["#0a8f3c", "#d61f69", "#7a5fa3", "#333", "#999"][k], color: "#fff", padding: ".3cqw .8cqw", display: "inline-block" }}>{["Add to cart", "BUY", "View", "Add To Cart", "Notify"][k]}</span></div>
          ))}
        </div>
      </div>
    </Mock>
  );
}
export function BeforeAfter() {
  const [x, setX] = useState(46);
  return (
    <div className="cmp" style={{ ["--x" as string]: `${x}%` }}>
      <div className="aspect-[16/10] overflow-hidden"><OldStore /></div>
      <div className="top"><StoreHome brand="beauty" /></div>
      <input type="range" min={4} max={96} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Slide to compare the store before and after the demonstration redesign" id="compare-redesign" />
      <div className="hd"><i><ChevronsLeftRight size={22} /></i></div>
      <span className="pointer-events-none absolute bottom-3 left-3 z-[2] rounded bg-ink px-2.5 py-1 text-sm font-semibold text-white">Before</span>
      <span className="pointer-events-none absolute right-3 bottom-3 z-[2] rounded bg-white px-2.5 py-1 text-sm font-semibold text-ink">After</span>
    </div>
  );
}

/* ---------- Technical support: theme editor ---------- */
function EditorPane({ fixed }: { fixed: boolean }) {
  const rows: [string, boolean][] = [["Announcement bar", true], ["Header", true], ["Image banner", fixed], ["Shop by pet", fixed], ["Featured food", fixed], ["Footer", true]];
  return (
    <div className="pn">
      <div className="pn-h"><span>Bramble & Paw homepage</span><span className="pill" style={fixed ? { background: "#dcefdc", color: "#175226" } : { background: "#fbdcd6", color: "#8f1a0c" }}>{fixed ? "All sections loading" : "3 sections missing"}</span></div>
      <div className="ed">
        <div className="ed-l">{rows.map(([r, ok]) => <p key={r} style={ok ? { background: "#fff8f2" } : { background: "#fbdcd6", color: "#8f1a0c" }}><span>{r}</span>{ok ? <Check style={{ width: "2cqw", height: "2cqw", flex: "none" }} /> : <TriangleAlert style={{ width: "2cqw", height: "2cqw", flex: "none" }} />}</p>)}</div>
        <div className="ed-c"><div className="ed-page">
          <div style={{ background: "#6f1c00", color: "#fff", textAlign: "center", padding: ".7cqw", fontSize: "1.4cqw" }}>Repeat orders made easy</div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "1.3cqw 2cqw" }}><b style={{ fontFamily: "var(--font-display)", fontSize: "2.4cqw" }}>Bramble & Paw</b><span>Dogs&ensp; Cats&ensp; Food&ensp; Beds</span></div>
          {fixed ? (
            <>
              <div style={{ background: "#fe9002", height: "15cqw", position: "relative", overflow: "hidden", padding: "3cqw" }}>
                <b style={{ fontFamily: "var(--font-display)", fontSize: "4cqw", lineHeight: 1, display: "block", width: "28cqw" }}>Dinner is served</b>
                <Bowl s={{ position: "absolute", right: "3cqw", bottom: "-1cqw", width: "23cqw" }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1cqw", padding: "1.5cqw" }}>{["Puppies", "Dogs", "Kittens", "Cats"].map((t, i) => <div key={t} style={{ background: ["#ffe1c4", "#fdc9a8", "#ffe1c4", "#fdc9a8"][i], padding: "2.3cqw 1cqw", textAlign: "center", fontWeight: 600 }}>{t}</div>)}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1cqw", padding: "0 1.5cqw 1.5cqw" }}>{["Chicken and rice", "Salmon bites", "Lamb stew"].map((t, i) => <div key={t}><div style={{ background: ["#6f1c00", "#fe5a01", "#511100"][i], height: "8cqw", display: "grid", placeItems: "center" }}><Bowl s={{ width: "9cqw" }} /></div><p style={{ paddingTop: ".5cqw", fontSize: "1.45cqw" }}>{t}</p></div>)}</div>
            </>
          ) : (
            <div style={{ padding: "1.5cqw", display: "grid", gap: "1cqw" }}>
              <div className="ck" style={{ height: "14cqw" }}>Image banner did not load</div><div className="ck" style={{ height: "7cqw" }}>Shop by pet did not load</div><div className="ck" style={{ height: "11.4cqw" }}>Featured food did not load</div>
            </div>
          )}
          <div style={{ background: "#2a0e05", height: "2.6cqw" }} />
        </div></div>
      </div>
    </div>
  );
}
const Bowl = ({ s }: { s: React.CSSProperties }) => (
  <svg viewBox="0 0 200 110" style={s}><path d="M35 45c10-28 30-14 38-24s28-14 38 0 26-6 38 8 16 10 16 20z" fill="#8a4a22" /><path d="M35 45c10-28 30-14 38-24 8-9 20-13 30-6-14 4-20 16-34 18S48 40 46 45z" fill="#a9632f" /><path d="M20 45h160l16 52q1 9-9 9H13q-10 0-9-9z" fill="#fff8f2" /><path d="M140 45h40l16 52q1 9-9 9h-40q4-32-7-61z" fill="#ecd3c0" /><path d="M20 45h160l3 10H17z" fill="#fe5a01" /></svg>
);
export function EditorMock() {
  const [fixed, setFixed] = useState(true);
  return (
    <div>
      <div className="flex gap-1 bg-ink p-2" role="group" aria-label="Show the homepage before or after the repair">
        {[false, true].map((v) => <button key={String(v)} type="button" aria-pressed={fixed === v} onClick={() => setFixed(v)} className={`min-h-11 flex-1 rounded px-4 text-[.95rem] font-semibold ${fixed === v ? "bg-amber text-ink" : "text-white hover:bg-white/10"}`}>{v ? "After repair" : "Before repair"}</button>)}
      </div>
      <Mock label={fixed ? "Theme editor with all homepage sections restored." : "Theme editor where three homepage sections have failed to load."}><EditorPane fixed={fixed} /></Mock>
    </div>
  );
}

/* ---------- Speed ---------- */
export function SpeedMock() {
  const rows: [string, number, number][] = [["Images", 92, 26], ["App scripts", 58, 31], ["Theme code", 24, 20], ["Fonts", 17, 9]];
  return (
    <Mock label="Sample page-weight review. Images and app scripts are the heaviest parts, and both shrink after optimisation.">
      <div className="pn" style={{ padding: "3.4cqw", fontSize: "2.5cqw" }}>
        <b style={{ fontFamily: "var(--font-display)", fontSize: "4.6cqw", lineHeight: 1.1, display: "block" }}>Most of this page's weight is images</b>
        <p style={{ margin: "1cqw 0 3cqw", color: "#6b4a3d" }}>Product page on mobile, sample data</p>
        {rows.map(([n, a, z]) => (
          <div key={n} style={{ display: "grid", gridTemplateColumns: "19cqw 1fr", alignItems: "center", padding: "1.5cqw 0", borderTop: "1px solid #f0e0d4" }}><b style={{ fontWeight: 600 }}>{n}</b><div style={{ display: "grid", gap: ".7cqw" }}><i style={{ display: "block", height: "2.7cqw", width: `${a}%`, background: "#e6c8b5" }} /><i style={{ display: "block", height: "2.7cqw", width: `${z}%`, background: "#fe5a01" }} /></div></div>
        ))}
        <div style={{ display: "flex", gap: "3cqw", paddingTop: "2cqw" }}>{[["#e6c8b5", "Before"], ["#fe5a01", "After"]].map(([c, t]) => <span key={t} style={{ display: "flex", gap: "1cqw", alignItems: "center" }}><i style={{ width: "2.4cqw", height: "2.4cqw", background: c }} />{t}</span>)}</div>
      </div>
    </Mock>
  );
}

/* ---------- Search listing ---------- */
export function SearchMock() {
  const L = ({ t, d, good }: { t: string; d: string; good?: boolean }) => (
    <div style={{ padding: "3cqw", background: good ? "#fff" : "#f7ebe2", border: good ? "3px solid #fe5a01" : "1px solid #ecd9cb", marginTop: "2cqw" }}>
      <p style={{ fontSize: "2.2cqw", color: "#6b4a3d" }}>{good ? "After" : "Before"}</p>
      <p style={{ fontSize: "2.25cqw", margin: "1.2cqw 0 .5cqw" }}><b>verdelle</b> · verdelle.example/products</p>
      <p style={{ fontSize: "3.5cqw", lineHeight: 1.2, fontWeight: 600, color: good ? "#8c2f00" : "#7d6357" }}>{t}</p>
      <p style={{ fontSize: "2.4cqw", marginTop: ".8cqw", color: "#4d3024" }}>{d}</p>
    </div>
  );
  return (
    <Mock label="Sample search listing before and after its title and description are rewritten.">
      <div className="pn" style={{ padding: "3.4cqw", fontSize: "2.4cqw" }}>
        <div style={{ border: "1.5px solid #b08a77", borderRadius: "9cqw", padding: "1.7cqw 3cqw", display: "flex", gap: "2cqw", alignItems: "center", fontSize: "2.7cqw" }}><Search style={{ width: "3cqw", height: "3cqw" }} />daily greens capsules vegan</div>
        <L t="VD-GRN-60 | Products | My Store" d="Home Shop Cart Login. Best quality product. Buy now. Free gift. Home Shop…" />
        <L good t="Daily Greens Capsules, 60 Vegan Capsules | Verdelle" d="A month of daily greens in 60 vegan capsules. See every ingredient and amount, how to take them and delivery times." />
      </div>
    </Mock>
  );
}

/* ---------- Catalogue ---------- */
export function CatalogueMock() {
  const before = [["lamp rust NEW", "Lt", "rust/orange", "lamp1"], ["Vase-Chalk (white)", "decor", "White", ""], ["LOUNGE CHAIR", "Chairs, sale", "oatmeal", "CH_OAT_2"]];
  const after = [["home-1", "Table lamp, steel, rust", "Lighting", "Rust", "LMP-001-RST"], ["home-2", "Vase, stoneware, chalk", "Vases", "Chalk", "VSE-001-CHK"], ["home-3", "Lounge chair, wool, oat", "Seating", "Oat", "CHR-001-OAT"]];
  return (
    <Mock label="Sample product data before and after tidying. Names, types, colours and SKUs follow one pattern afterwards.">
      <div className="pn" style={{ fontSize: "2cqw" }}>
        <div style={{ background: "#f4e4d8", padding: "1.6cqw 2cqw", color: "#6b4a3d" }}>
          <b style={{ padding: "0 1.4cqw" }}>As received</b>
          <table className="tb"><tbody>{before.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ borderColor: "#e3cbb9" }}>{c || "(blank)"}</td>)}</tr>)}</tbody></table>
        </div>
        <div style={{ padding: "2cqw" }}>
          <b style={{ padding: "0 1.4cqw", fontFamily: "var(--font-display)", fontSize: "2.8cqw" }}>Ready for the store</b>
          <table className="tb"><thead><tr>{["", "Product", "Type", "Colour", "SKU"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{after.map((r) => <tr key={r[1]}><td style={{ width: "9cqw" }}><div style={{ width: "6.4cqw", height: "7.4cqw" }}><img src={shop(r[0])} alt="" loading="lazy" /></div></td><td><b>{r[1]}</b></td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td></tr>)}</tbody></table>
        </div>
      </div>
    </Mock>
  );
}

/* ---------- Automation ---------- */
export function FlowMock() {
  const N = ({ i: I, t, d, c = "#fff", k = "#2a0e05" }: { i: typeof Mail; t: string; d: string; c?: string; k?: string }) => (
    <div style={{ background: c, color: k, padding: "2.4cqw 3cqw", display: "grid", gridTemplateColumns: "6cqw 1fr", alignItems: "center", gap: "2cqw", borderRadius: "0 3.5cqw 0 3.5cqw" }}><I style={{ width: "5cqw", height: "5cqw" }} /><div><b style={{ fontSize: "3cqw", display: "block" }}>{t}</b><span style={{ fontSize: "2.35cqw" }}>{d}</span></div></div>
  );
  const S = () => <i style={{ display: "block", width: "3px", height: "3.4cqw", background: "#b08a77", margin: "0 auto" }} />;
  return (
    <Mock label="Sample cart reminder workflow: cart left, wait, check for an order, send reminder, then exit or follow up.">
      <div style={{ background: "#f7e8dc", padding: "4cqw 12cqw", width: "100cqw" }}>
        <N i={ShoppingCart} t="A shopper leaves a cart" d="They have agreed to receive emails" c="#fe9002" /><S />
        <N i={Clock} t="Wait three hours" d="Many people come back by themselves" /><S />
        <N i={Mail} t="Email 1: your cart is saved" d="Shows the items and delivery details" /><S />
        <N i={UserRound} t="Have they ordered?" d="Yes: leave the workflow" c="#6f1c00" k="#fff" /><S />
        <N i={Mail} t="Email 2: a question answered" d="Sizing, returns or how to get in touch" />
      </div>
    </Mock>
  );
}

/* ---------- Monthly upkeep ---------- */
export function CalendarMock() {
  const ev: Record<number, [string, string, string]> = { 2: ["Stock check", "#ffe1c4", "#2a0e05"], 4: ["New arrivals", "#fe5a01", "#2a0e05"], 9: ["Swap homepage banner", "#fe9002", "#2a0e05"], 11: ["Link and form check", "#ffe1c4", "#2a0e05"], 16: ["Sale goes live", "#6f1c00", "#fff"], 19: ["Sale ends", "#6f1c00", "#fff"], 23: ["Price updates", "#ffe1c4", "#2a0e05"], 25: ["Monthly review", "#2a0e05", "#fff"] };
  return (
    <Mock label="Sample monthly schedule for a store: stock check, new arrivals, banner change, link check, a sale, price updates and a review.">
      <div className="pn" style={{ padding: "3cqw", fontSize: "2cqw" }}>
        <b style={{ fontFamily: "var(--font-display)", fontSize: "4.2cqw", display: "block", paddingBottom: "2cqw" }}>This month on your store</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderLeft: "1px solid #ecd9cb", borderTop: "1px solid #ecd9cb" }}>
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => <b key={d} style={{ padding: "1.1cqw 1.3cqw", borderRight: "1px solid #ecd9cb", borderBottom: "1px solid #ecd9cb", background: "#fff8f2" }}>{d}</b>)}
          {[1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26].map((d) => <div key={d} style={{ height: "12.4cqw", padding: "1cqw", borderRight: "1px solid #ecd9cb", borderBottom: "1px solid #ecd9cb" }}>{d}{ev[d] && <span style={{ display: "block", marginTop: ".6cqw", padding: "1cqw", background: ev[d][1], color: ev[d][2], fontWeight: 600, fontSize: "1.95cqw", lineHeight: 1.15 }}>{ev[d][0]}</span>}</div>)}
        </div>
      </div>
    </Mock>
  );
}

/* ---------- Campaign banners ---------- */
export function BannersMock() {
  const F = "'Cormorant Garamond', serif";
  return (
    <Mock label="Demonstration campaign visuals for fictional brands: a wide banner, a square post and a tall advert.">
      <div style={{ width: "100cqw", display: "grid", gridTemplateColumns: "1.62fr 1fr", gap: "1.6cqw", background: "#fff", padding: "1.6cqw" }}>
        <div style={{ position: "relative", height: "31cqw", overflow: "hidden", gridColumn: "1 / -1" }}><img src={shop("jewellery-wide")} alt="" /><div style={{ position: "absolute", left: "4cqw", top: "5cqw", width: "36cqw", color: "#ffeeda" }}><p style={{ fontFamily: F, fontSize: "6.2cqw", lineHeight: .98, fontWeight: 500 }}>For the one who says “no gifts”</p><p style={{ fontSize: "2cqw", marginTop: "2cqw" }}>Isaro gift edit, wrapped by hand</p></div></div>
        <div style={{ display: "grid", gap: "1.6cqw" }}>
          <div style={{ position: "relative", height: "24cqw", background: "#fe9002", overflow: "hidden" }}><img src={shop("wellness-hero")} alt="" style={{ objectPosition: "50% 12%" }} /><p style={{ position: "absolute", top: "2.2cqw", left: "2.6cqw", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "3.9cqw", lineHeight: 1, color: "#17382a" }}>Two a day. That's it.</p></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.6cqw" }}>
            <div style={{ position: "relative", height: "28cqw" }}><img src={shop("fashion-2")} alt="" /><p style={{ position: "absolute", left: "1.8cqw", top: "1.8cqw", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "3.4cqw", lineHeight: 1, color: "#331409" }}>Carries<br />the lot</p></div>
            <div style={{ position: "relative", height: "28cqw" }}><img src={shop("beauty-1")} alt="" /><p style={{ position: "absolute", left: "1.8cqw", top: "1.8cqw", fontFamily: "Italiana, serif", fontSize: "3.6cqw", lineHeight: 1, color: "#4d170b" }}>Two drops</p></div>
          </div>
        </div>
        <div style={{ position: "relative", overflow: "hidden", height: "53.6cqw" }}><img src={shop("audio-hero")} alt="" style={{ objectPosition: "66% 50%" }} /><p style={{ position: "absolute", left: "2.6cqw", right: "2cqw", top: "3cqw", fontFamily: "'Syne Variable',sans-serif", fontWeight: 800, fontSize: "4.6cqw", lineHeight: 1, color: "#fff1e6" }}>Quiet, please</p><span style={{ position: "absolute", left: "2.6cqw", bottom: "3cqw", background: "#fe5a01", color: "#2a0e05", fontWeight: 600, padding: "1.2cqw 2.2cqw", fontSize: "2cqw" }}>See the T1</span></div>
      </div>
    </Mock>
  );
}

/* ---------- Social launch week ---------- */
export function SocialMock() {
  const IT = "Italiana, serif";
  const cells: { d: string; job: string; bg: string; img?: string; t?: string; ink?: string; play?: boolean }[] = [
    { d: "Mon", job: "Teach", bg: "#b8482a", t: "Why skin feels tight after washing", ink: "#fff4ea" },
    { d: "Tue", job: "Tease", bg: "#f3cdb9", img: "beauty-1", t: "Thursday", ink: "#4d170b" },
    { d: "Wed", job: "Show", bg: "#efb79c", img: "beauty-3", play: true },
    { d: "Thu", job: "Launch", bg: "#e9a88c", img: "beauty-hero", t: "It's here", ink: "#4d170b" },
    { d: "Fri", job: "Answer", bg: "#fff4ea", t: "“Can I use it with my cream?”", ink: "#b8482a" },
    { d: "Sat", job: "Show", bg: "#f6e4da", img: "beauty-2", play: true },
  ];
  return (
    <Mock label="Sample social media launch week for the fictional skincare brand Mirefa: six posts labelled by purpose, from teaching to launch.">
      <div className="pn" style={{ fontSize: "2.1cqw" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "2.4cqw", padding: "2.6cqw 3cqw" }}><i style={{ width: "10cqw", height: "10cqw", borderRadius: "50%", background: "#b8482a", color: "#fff4ea", display: "grid", placeItems: "center", fontFamily: IT, fontSize: "5cqw", flex: "none" }}>m</i><div><b style={{ fontSize: "2.8cqw", display: "block" }}>mirefa.skin</b>Skincare in three steps. New serum on Thursday.</div></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".6cqw" }}>
          {cells.map((c) => (
            <div key={c.d} style={{ position: "relative", aspectRatio: "4/5", background: c.bg, overflow: "hidden" }}>
              {c.img && <img src={shop(c.img)} alt="" loading="lazy" style={{ position: "absolute", inset: 0, objectPosition: "66% 60%" }} />}
              {c.t && <p style={{ position: "absolute", inset: "2.6cqw 2.2cqw auto", fontFamily: IT, fontSize: c.img ? "4.6cqw" : "4.9cqw", lineHeight: 1.05, color: c.ink }}>{c.t}</p>}
              {c.play && <Play style={{ position: "absolute", top: "2cqw", right: "2cqw", width: "4cqw", height: "4cqw", fill: "#fff", color: "#fff" }} />}
              <span className="pill" style={{ position: "absolute", left: "1.6cqw", bottom: "1.6cqw", background: "#2a0e05", color: "#fff", fontSize: "1.9cqw" }}>{c.d}: {c.job}</span>
            </div>
          ))}
        </div>
      </div>
    </Mock>
  );
}

/* ---------- Emails ---------- */
export function EmailMock() {
  const F = "'Cormorant Garamond', serif";
  const E = ({ img, h, p, b, off }: { img: string; h: string; p: string; b: string; off: string }) => (
    <div style={{ background: "#fffaf5", color: "#4a1308", textAlign: "center", marginTop: off, boxShadow: "0 1.2cqw 3cqw rgb(27 10 4 / .28)" }}>
      <b style={{ fontFamily: F, letterSpacing: ".16em", fontSize: "2.6cqw", display: "block", padding: "1.6cqw" }}>ISARO</b>
      <div style={{ height: "25cqw", overflow: "hidden" }}><img src={shop(img)} alt="" loading="lazy" /></div>
      <div style={{ padding: "2.2cqw 2.2cqw 1.8cqw" }}><p style={{ fontFamily: F, fontSize: "3.5cqw", lineHeight: 1, fontWeight: 600 }}>{h}</p><p style={{ fontSize: "1.62cqw", margin: "1.3cqw 0 1.8cqw" }}>{p}</p><span style={{ background: "#4a1308", color: "#ffeeda", padding: "1.1cqw 2.2cqw", display: "inline-block", fontSize: "1.65cqw", fontWeight: 600 }}>{b}</span><p style={{ fontSize: "1.35cqw", marginTop: "2cqw", textDecoration: "underline" }}>Unsubscribe</p></div>
    </div>
  );
  return (
    <Mock label="Three demonstration emails for the fictional jewellery brand Isaro: a welcome, a cart reminder and a launch.">
      <div style={{ width: "100cqw", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2.4cqw", padding: "4cqw 3.4cqw", background: "#c9562a", alignItems: "start" }}>
        <E img="jewellery-2" h="Hello, and thank you" p="Here is who makes our pieces, and how to find your ring size at home." b="Meet the makers" off="0" />
        <E img="jewellery-1" h="Your ring is still here" p="Your cart is saved. Not sure about the size? Reply and we will help." b="Return to your cart" off="4cqw" />
        <E img="jewellery-3" h="New: stacked bangles" p="Three slim bangles to wear together, or to share with a sister." b="See the set" off="1.6cqw" />
      </div>
    </Mock>
  );
}
