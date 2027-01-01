import Image from "next/image";
import Link from "next/link";

const NAVY = "#0a2e6e";
const INK = "#141c2b";
const MUTED = "#55617a";
const TINT = "#eef2fa";
const ACCENT = "#2f7df6";

function Bolt({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: center ? "center" : "flex-start", color: NAVY, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 14 }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
      {children}
    </p>
  );
}

const SERVICES = [
  ["Network Solutions", "Cutting-edge rack-and-stack integration for non-terrestrial and terrestrial network systems. A streamlined approach that accelerates deployment, ensures weekly targets, and drives high customer satisfaction — with long-term quality and scalable offerings as needs evolve."],
  ["Comprehensive RAN Solutions", "Deep expertise in Radio Access Network design, optimization, and deployment — end-to-end service offerings from initial architecture through continuous improvement."],
  ["5G Design & Implementation", "Full 5G capability including design, optimization, and small cell deployment — for clients seeking advanced, future-ready network solutions."],
  ["Performance Management", "Network performance management built on KPIs, analytics, and continuous improvement strategies — ensuring optimal service delivery, always."],
  ["Technology Trials & Integration", "Extensive experience conducting technology trials and integrating new systems against the latest telecom standards — so your solutions stay current and effective."],
  ["Consulting & Strategy", "Strategic consulting that helps clients navigate the evolving telecom landscape — market analysis, operational optimization, and clear roadmaps."],
];

export default function Home() {
  return (
    <main style={{ paddingTop: 68 }}>
      {/* HERO — editorial split */}
      <section style={{ maxWidth: 1214, margin: "0 auto", padding: "48px 32px", height: "calc(100vh / 1.1 - 76px)", minHeight: 560, alignItems: "center", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "clamp(28px,4vw,64px)" }} className="hero-split">
        <div>
          <h1 className="display" style={{ fontSize: "clamp(2rem, min(4.4vw, 5.8vh), 3.5rem)", lineHeight: 1.08, color: INK, margin: "0 0 18px" }}>
            Empowering global solutions + a connected future
          </h1>
          <p style={{ fontSize: "clamp(1rem, 1.35vw, 1.12rem)", lineHeight: 1.75, color: MUTED, margin: "0 0 26px", maxWidth: 500 }}>
            Experience a partnership that prioritizes your goals and accelerates your growth. Success is a shared journey — we build strong, transparent partnerships, harnessing diverse perspectives and expertise so every solution is tailored to your specific goals.
          </p>
          <div style={{ display: "flex", gap: 26, flexWrap: "wrap", marginBottom: 30 }}>
            {[
              ["RAN · 5G · IoT", "end-to-end expertise"],
              ["Simplicity", "best practices · high performance"],
            ].map(([n, l]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: INK }}>{n}</p>
                  <p style={{ margin: 0, fontSize: 13, color: MUTED }}>{l}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/services" style={{ background: NAVY, color: "#fff", padding: "14px 30px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>Explore our services</Link>
            <Link href="/contact" style={{ border: "1.5px solid #c4cfe2", color: INK, padding: "12.5px 28px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15, background: "white" }}>Start a conversation</Link>
          </div>
        </div>
        <div style={{ position: "relative", aspectRatio: "4/4.2", maxHeight: "calc(100vh / 1.1 - 172px)", borderRadius: 4, overflow: "hidden", clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 56px), calc(100% - 56px) 100%, 0 100%)", boxShadow: "0 20px 60px rgba(10,46,110,0.18)" }} className="hero-arch">
          <Image src="/img/hero.jpg" alt="One World Professionals — connected future" fill priority style={{ objectFit: "cover" }} />
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(44px,6vw,84px) 32px", textAlign: "center" }}>
        <Bolt center>Services</Bolt>
        <h2 className="display" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)", color: INK, margin: "0 0 14px" }}>The values we offer our customers</h2>
        <p style={{ fontSize: 16, color: MUTED, maxWidth: 560, margin: "0 auto 46px", lineHeight: 1.7 }}>Six disciplines, one philosophy — simplicity, best practices, and high performance.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, textAlign: "left" }}>
          {SERVICES.map(([t, b]) => (
            <div key={t} style={{ background: "white", borderRadius: 16, padding: "28px 26px", boxShadow: "0 2px 14px rgba(10,46,110,0.06)", border: "1px solid rgba(10,46,110,0.06)" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" style={{ marginBottom: 14 }}><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
              <h3 style={{ fontSize: 18.5, color: INK, margin: "0 0 10px", fontWeight: 700 }}>{t}</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: MUTED, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 34 }}>
          <Link href="/services" style={{ background: NAVY, color: "#fff", padding: "14px 30px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>Services in depth</Link>
        </div>
      </section>

      {/* PHILOSOPHY BAND */}
      <section style={{ background: TINT, padding: "clamp(44px,6vw,80px) 32px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
          <Bolt center>Our philosophy</Bolt>
          <p className="display" style={{ fontSize: "clamp(1.5rem, 3.4vw, 2.4rem)", lineHeight: 1.4, color: INK, margin: 0 }}>
            Simplicity. Best practices. High performance.
          </p>
          <p style={{ fontSize: 16, color: MUTED, maxWidth: 620, margin: "18px auto 0", lineHeight: 1.75 }}>
            We prioritize transparent partnerships with our clients and stakeholders — working together, harnessing diverse perspectives, ensuring every solution fits your specific goals and aspirations.
          </p>
        </div>
      </section>

      {/* FUTURE TEASER */}
      <section style={{ maxWidth: 1150, margin: "0 auto", padding: "clamp(50px,7vw,100px) 32px", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "clamp(28px,4vw,64px)", alignItems: "center" }} className="feat-split">
        <div style={{ position: "relative", aspectRatio: "4/3.4", borderRadius: 18, overflow: "hidden" }} className="feat-img">
          <Image src="/img/hero.jpg" alt="A connected world" fill style={{ objectFit: "cover" }} />
        </div>
        <div>
          <Bolt>Building a connected world</Bolt>
          <h2 className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", color: INK, margin: "0 0 18px", lineHeight: 1.15 }}>Connectivity is at the heart of everything ahead</h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: MUTED, margin: "0 0 24px" }}>
            Smart cities, autonomous vehicles, remote work, virtual healthcare — the future runs on the networks we design today. See how One World Professionals is shaping the next decade of telecommunications.
          </p>
          <Link href="/future" style={{ color: NAVY, fontWeight: 700, fontSize: 15, textDecoration: "none", borderBottom: `2px solid ${NAVY}`, paddingBottom: 3 }}>Read the vision →</Link>
        </div>
      </section>

      {/* FAQ TEASER */}
      <section style={{ background: "white", padding: "clamp(44px,6vw,80px) 32px", borderTop: "1px solid rgba(10,46,110,0.07)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <Bolt center>Questions</Bolt>
          <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)", color: INK, margin: "0 0 16px" }}>Straight answers, before you even ask</h2>
          <p style={{ fontSize: 16, color: MUTED, margin: "0 0 30px", lineHeight: 1.75 }}>What we do, the industries we serve, how we ensure quality, and how to get started.</p>
          <Link href="/faq" style={{ color: NAVY, fontWeight: 700, fontSize: 15, textDecoration: "none", borderBottom: `2px solid ${NAVY}`, paddingBottom: 3 }}>Read the FAQs →</Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: NAVY, padding: "clamp(50px,7vw,90px) 32px", textAlign: "center" }}>
        <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)", color: "white", margin: "0 0 16px" }}>One World + Professional Engineering</h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", maxWidth: 540, margin: "0 auto 32px", lineHeight: 1.75 }}>
          Discover how our innovative solutions can transform your business.<br />Let&rsquo;s embark on this journey together.
        </p>
        <Link href="/contact" style={{ background: ACCENT, color: "#fff", padding: "15px 36px", borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: 15.5, display: "inline-block" }}>Contact us</Link>
      </section>
    </main>
  );
}
