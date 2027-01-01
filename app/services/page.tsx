import PageHero from "../../components/PageHero";
import Link from "next/link";

export const metadata = { title: "Services", description: "Network solutions, comprehensive RAN design and optimization, 5G implementation, performance management, technology trials, and strategic telecom consulting." };

const NAVY = "#0a2e6e";
const INK = "#141c2b";
const MUTED = "#55617a";
const ACCENT = "#2f7df6";

const SECTIONS: { title: string; body: string; points: string[] }[] = [
  {
    title: "Network Solutions",
    body: "We specialize in cutting-edge rack-and-stack integration for non-terrestrial and terrestrial network systems. Our streamlined approach accelerates deployment, ensures weekly targets, and drives high customer satisfaction.",
    points: ["Rack-and-stack integration, terrestrial and non-terrestrial", "Streamlined deployment methodology", "Weekly delivery targets, consistently met", "Scalable offerings that evolve with your needs"],
  },
  {
    title: "Comprehensive RAN Solutions",
    body: "Deep expertise in Radio Access Network design, optimization, and deployment — true end-to-end service, from the first architectural decision through long-term performance.",
    points: ["RAN design and architecture", "Network optimization programs", "Deployment execution at scale", "End-to-end accountability"],
  },
  {
    title: "5G Design & Implementation",
    body: "Full-spectrum 5G capability for clients seeking advanced network solutions — including the small cell deployments that dense, modern networks demand.",
    points: ["5G network design", "Optimization for coverage and capacity", "Small cell deployment", "Integration with existing infrastructure"],
  },
  {
    title: "Performance Management Services",
    body: "Network performance management built on measurement, not guesswork — KPIs, analytics, and continuous improvement strategies to ensure optimal service delivery.",
    points: ["KPI definition and tracking", "Network analytics", "Continuous improvement strategies", "Service-delivery assurance"],
  },
  {
    title: "Technology Trials & Integration",
    body: "Extensive experience conducting technology trials and integrating new systems against the latest telecom standards — so your network never falls behind the curve.",
    points: ["Technology trial design and execution", "New-system integration", "Latest telecom standards", "Vendor-neutral evaluation"],
  },
  {
    title: "Consulting & Strategy Development",
    body: "Strategic consulting that helps clients navigate the evolving telecom landscape — market analysis, operational optimization, and clear-eyed roadmaps for what comes next.",
    points: ["Market analysis", "Operational optimization", "Technology roadmapping", "Regulatory and compliance guidance"],
  },
];

export default function Services() {
  return (
    <main>
      <PageHero eyebrow="Services" title="Six disciplines, end to end" lede="From rack-and-stack integration to boardroom strategy — everything a modern network needs, delivered under one philosophy: simplicity, best practices, high performance." img="/img/hero.jpg" imgAlt="Network solutions" />

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "20px 32px 80px" }}>
        {SECTIONS.map((s, i) => (
          <div key={s.title} style={{ display: "grid", gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.1fr)", gap: "clamp(20px,4vw,56px)", padding: "clamp(28px,4vw,44px) 0", borderTop: i === 0 ? "none" : "1px solid rgba(10,46,110,0.09)" }} className="feat-split">
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 1.5, margin: "0 0 8px" }}>{String(i + 1).padStart(2, "0")}</p>
              <h2 style={{ fontSize: "clamp(1.4rem,2.6vw,1.9rem)", color: INK, margin: 0, lineHeight: 1.2 }}>{s.title}</h2>
            </div>
            <div>
              <p style={{ fontSize: 15.5, lineHeight: 1.75, color: MUTED, margin: "0 0 16px" }}>{s.body}</p>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14.5, lineHeight: 2, color: INK }}>
                {s.points.map(p => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
        <div style={{ textAlign: "center", marginTop: 30 }}>
          <Link href="/contact" style={{ background: NAVY, color: "#fff", padding: "14px 32px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>Discuss your project</Link>
        </div>
      </section>
    </main>
  );
}
