import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Building a Connected World", description: "How One World Professionals is shaping the future of telecommunications — 5G, IoT, AI, and end-to-end network solutions for what comes next.", alternates: { canonical: "/future" } };

const INK = "#141c2b";
const MUTED = "#55617a";
const NAVY = "#0a2e6e";
const ACCENT = "#2f7df6";

export default function Future() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "140px 24px 90px" }}>
      <p style={{ color: NAVY, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— The vision</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.2rem)", color: INK, marginBottom: 8 }}>Building a connected world</h1>
      <p style={{ fontSize: 17, fontStyle: "italic", color: MUTED, marginBottom: 34 }}>How One World Professionals is shaping the future of telecommunications.</p>

      <div style={{ position: "relative", height: 320, borderRadius: 16, overflow: "hidden", marginBottom: 38, boxShadow: "0 8px 30px rgba(10,46,110,0.14)" }}>
        <Image src="/img/hero.jpg" alt="A connected future" fill style={{ objectFit: "cover" }} />
      </div>

      <h2 style={{ fontSize: 24, color: INK, marginBottom: 12 }}>The power of connectivity</h2>
      <p style={{ fontSize: 16.5, lineHeight: 1.85, color: "#3d4a5c" }}>
        Connectivity is at the heart of everything we do — from smart cities and autonomous vehicles to remote work
        and virtual healthcare. At One World Professionals, our expertise spans the entire telecommunications
        ecosystem, ensuring that our clients stay ahead in this dynamic industry.
      </p>

      <h2 style={{ fontSize: 24, color: INK, margin: "34px 0 12px" }}>Delivering end-to-end solutions</h2>
      <p style={{ fontSize: 16.5, lineHeight: 1.85, color: "#3d4a5c" }}>Our services cover the full lifecycle:</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, margin: "20px 0 30px" }}>
        {["Network design & optimization", "5G & IoT implementation", "Consulting & project management", "Safety & regulatory compliance"].map(x => (
          <div key={x} style={{ background: "#eef2fa", borderRadius: 12, padding: "16px 18px", fontSize: 15, fontWeight: 600, color: NAVY, display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0 }}><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
            {x}
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 24, color: INK, margin: "10px 0 12px" }}>Harnessing cutting-edge technology</h2>
      <p style={{ fontSize: 16.5, lineHeight: 1.85, color: "#3d4a5c" }}>
        We integrate innovations like 5G, IoT, and artificial intelligence into our services — enabling clients
        to unlock new capabilities and expand their reach. The networks being designed today will carry the
        applications of the next decade, and we build them with that horizon in mind.
      </p>

      <h2 style={{ fontSize: 24, color: INK, margin: "34px 0 12px" }}>The road ahead</h2>
      <p style={{ fontSize: 16.5, lineHeight: 1.85, color: "#3d4a5c" }}>
        With One World Professionals, you&rsquo;re choosing a partner committed to building a truly connected
        world. Let&rsquo;s start the conversation.
      </p>
      <div style={{ marginTop: 30 }}>
        <Link href="/contact" style={{ background: NAVY, color: "#fff", padding: "14px 30px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>Start the conversation</Link>
      </div>
    </main>
  );
}
