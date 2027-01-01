import Image from "next/image";

const NAVY = "#0a2e6e";
const INK = "#141c2b";
const MUTED = "#55617a";
const ACCENT = "#2f7df6";

export default function PageHero({ eyebrow, title, lede, img, imgAlt }: { eyebrow: string; title: string; lede?: string; img: string; imgAlt: string }) {
  return (
    <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(124px,15vh,150px) 32px clamp(30px,4vw,54px)", display: "grid", gridTemplateColumns: "minmax(0,1.15fr) minmax(0,0.85fr)", gap: "clamp(24px,4vw,60px)", alignItems: "center" }} className="pagehero-split">
      <div>
        <p style={{ display: "flex", alignItems: "center", gap: 8, color: NAVY, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 14 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
          {eyebrow}
        </p>
        <h1 className="display" style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.4rem)", lineHeight: 1.08, color: INK, margin: "0 0 18px" }}>{title}</h1>
        {lede && <p style={{ fontSize: "clamp(1rem,1.3vw,1.1rem)", lineHeight: 1.75, color: MUTED, margin: 0, maxWidth: 520 }}>{lede}</p>}
      </div>
      <div style={{ position: "relative", aspectRatio: "4/3.1", borderRadius: 4, overflow: "hidden", clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 44px), calc(100% - 44px) 100%, 0 100%)", boxShadow: "0 16px 44px rgba(10,46,110,0.14)" }} className="pagehero-arch">
        <Image src={img} alt={imgAlt} fill priority style={{ objectFit: "cover" }} />
      </div>
    </section>
  );
}
