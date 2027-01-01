import PageHero from "../../components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Telecom Network Services — RAN, 5G, Integration & Consulting",
  description: "End-to-end telecom services: network integration, RAN design and optimization, 5G implementation, performance management, technology trials, and strategic consulting from One World Professionals, Sammamish WA.",
  alternates: { canonical: "/services" },
};

const NAVY = "#0a2e6e";
const INK = "#141c2b";
const MUTED = "#55617a";
const ACCENT = "#2f7df6";
const TINT = "#eef3fb";

const SECTIONS: { title: string; body: string; points: string[]; icon: string }[] = [
  {
    title: "Network Solutions",
    icon: "M4 6h16M4 12h16M4 18h16",
    body: "Cutting-edge rack-and-stack integration for non-terrestrial and terrestrial network systems. A streamlined approach that accelerates deployment, hits weekly targets, and drives high customer satisfaction.",
    points: ["Rack-and-stack integration, terrestrial and non-terrestrial", "Streamlined deployment methodology", "Weekly delivery targets, consistently met", "Scalable offerings that evolve with your needs"],
  },
  {
    title: "Comprehensive RAN Solutions",
    icon: "M12 3v18M5 8l14 8M19 8L5 16",
    body: "Deep expertise in Radio Access Network design, optimization, and deployment — true end-to-end service, from the first architectural decision through long-term performance.",
    points: ["RAN design and architecture", "Network optimization programs", "Deployment execution at scale", "End-to-end accountability"],
  },
  {
    title: "5G Design & Implementation",
    icon: "M13 2 3 14h7l-1 8 10-12h-7l1-8z",
    body: "Full-spectrum 5G capability for clients seeking advanced network solutions — including the small cell deployments that dense, modern networks demand.",
    points: ["5G network design", "Coverage and capacity optimization", "Small cell deployment", "Integration with existing infrastructure"],
  },
  {
    title: "Performance Management",
    icon: "M3 20h18M6 16v-5M11 16V8M16 16v-8M21 16V5",
    body: "Network performance management built on measurement, not guesswork — KPIs, analytics, and continuous improvement strategies that ensure optimal service delivery.",
    points: ["KPI definition and tracking", "Network analytics and reporting", "Continuous improvement programs", "Service-delivery assurance"],
  },
  {
    title: "Technology Trials & Integration",
    icon: "M9 3v6l-5 9a3 3 0 0 0 3 4h10a3 3 0 0 0 3-4l-5-9V3M8 3h8",
    body: "Extensive experience conducting technology trials and integrating new systems against the latest telecom standards — so your network never falls behind the curve.",
    points: ["Trial design and execution", "New-system integration", "Latest telecom standards", "Vendor-neutral evaluation"],
  },
  {
    title: "Consulting & Strategy",
    icon: "M12 2a7 7 0 0 1 7 7c0 3-2 5-4 6v2h-6v-2c-2-1-4-3-4-6a7 7 0 0 1 7-7zM9 20h6",
    body: "Strategic consulting that helps clients navigate the evolving telecom landscape — market analysis, operational optimization, and clear-eyed roadmaps for what comes next.",
    points: ["Market analysis", "Operational optimization", "Technology roadmapping", "Regulatory and compliance guidance"],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SECTIONS.map((s, i) => ({
    "@type": "Service",
    position: i + 1,
    name: s.title,
    description: s.body,
    provider: { "@type": "ProfessionalService", name: "One World Professionals", telephone: "+1-425-591-6842" },
  })),
};

export default function Services() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="Services" title="Six disciplines, end to end" lede="From rack-and-stack integration to boardroom strategy — everything a modern network needs, delivered under one philosophy: simplicity, best practices, high performance." img="/img/hero.jpg" imgAlt="Telecom network solutions" />

      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(30px,4vw,56px) 32px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 22 }}>
          {SECTIONS.map((s, i) => (
            <div key={s.title} style={{ background: "white", borderRadius: 18, padding: "30px 28px", border: "1px solid rgba(10,46,110,0.08)", boxShadow: "0 2px 16px rgba(10,46,110,0.05)", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: TINT, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                </div>
                <div>
                  <p style={{ fontSize: 11.5, fontWeight: 700, color: ACCENT, letterSpacing: 1.6, margin: 0 }}>{String(i + 1).padStart(2, "0")}</p>
                  <h2 style={{ fontSize: "1.28rem", color: INK, margin: 0, lineHeight: 1.25 }}>{s.title}</h2>
                </div>
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: MUTED, margin: "0 0 16px" }}>{s.body}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", fontSize: 13.5, lineHeight: 1.5, color: INK, marginTop: "auto" }}>
                {s.points.map(p => (
                  <li key={p} style={{ display: "flex", gap: 9, padding: "5px 0", alignItems: "flex-start" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><path d="M20 6 9 17l-5-5" /></svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 48, background: NAVY, borderRadius: 20, padding: "clamp(34px,5vw,52px) 32px" }}>
          <h2 style={{ color: "white", fontSize: "clamp(1.4rem,3vw,2rem)", margin: "0 0 12px" }}>Tell us what your network needs next</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, margin: "0 0 24px" }}>A short conversation is the fastest way to scope any engagement.</p>
          <Link href="/contact" style={{ background: ACCENT, color: "#fff", padding: "14px 34px", borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: 15, display: "inline-block" }}>Discuss your project</Link>
        </div>
      </section>
    </main>
  );
}
