import Link from "next/link";

export const metadata = { title: "Blog", description: "Insights from One World Professionals on telecommunications, 5G, and the connected future.", alternates: { canonical: "/blog" } };

const INK = "#141c2b";
const MUTED = "#55617a";

export default function Blog() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "140px 24px 90px" }}>
      <p style={{ color: "#0a2e6e", fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— Insights</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.1rem)", color: INK, margin: "0 0 34px" }}>Blog</h1>
      <Link href="/future" style={{ textDecoration: "none" }}>
        <article style={{ background: "white", borderRadius: 16, border: "1px solid rgba(10,46,110,0.08)", padding: "26px 28px", boxShadow: "0 2px 12px rgba(10,46,110,0.05)" }}>
          <p style={{ fontSize: 13, color: MUTED, margin: "0 0 8px" }}>Sep 12, 2024 · Rajan Babu · Tutorials</p>
          <h2 style={{ fontSize: 21, color: INK, margin: "0 0 10px" }}>How One World Professionals is Shaping the Future of Telecommunications</h2>
          <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, margin: "0 0 12px" }}>Connectivity is at the heart of everything we do, from smart cities and autonomous vehicles to remote work and virtual healthcare…</p>
          <span style={{ fontSize: 13, color: "#2f7df6", fontWeight: 600 }}>technology · connected world — read the full piece →</span>
        </article>
      </Link>
    </main>
  );
}
