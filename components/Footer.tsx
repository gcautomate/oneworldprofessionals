import Link from "next/link";

const PALE = "#c7d6f2";
const MUTED = "#8fa3c8";

export default function Footer() {
  return (
    <footer style={{ background: "#071d47", color: MUTED, position: "relative", overflow: "hidden" }}>
      <svg width="420" height="420" viewBox="0 0 24 24" fill="none" stroke="rgba(199,214,242,0.05)" strokeWidth="0.6" style={{ position: "absolute", right: -110, top: -60, transform: "rotate(24deg)", pointerEvents: "none" }}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" /></svg>

      <div style={{ borderBottom: "1px solid rgba(199,214,242,0.12)", padding: "20px 28px" }}>
        <p style={{ maxWidth: 1150, margin: "0 auto", fontSize: 14, letterSpacing: 0.3, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2f7df6" strokeWidth="2" strokeLinecap="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
          <span style={{ color: PALE }}>Now engaging:</span> network design, 5G implementation, and performance programs for operators and enterprises.
          <Link href="/contact" style={{ color: "#2f7df6", textDecoration: "none", fontWeight: 600, borderBottom: "1px solid rgba(47,125,246,0.5)" }}>Start a conversation →</Link>
        </p>
      </div>

      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "52px 28px 10px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 36, fontSize: 14.5, lineHeight: 1.85, position: "relative" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo.svg" alt="" style={{ height: 30, width: "auto", filter: "brightness(0) invert(1)" }} />
          </div>
          <p>Empowering global solutions and a connected future — end-to-end telecom network services, from design through optimization.</p>
          <p style={{ fontStyle: "italic", fontSize: 13.5, opacity: 0.8 }}>&ldquo;Success is a shared journey.&rdquo;</p>
        </div>
        <div>
          <p style={{ color: "#2f7df6", fontWeight: 700, marginBottom: 12, fontSize: 12.5, letterSpacing: 2, textTransform: "uppercase" }}>Explore</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {[["Services","/services"],["Connected Future","/future"],["FAQs","/faq"],["Blog","/blog"],["Contact","/contact"]].map(([l,h]) => (
              <Link key={h} href={h} style={{ color: MUTED, textDecoration: "none", fontSize: 14.5 }}>{l}</Link>
            ))}
          </div>
        </div>
        <div>
          <p style={{ color: "#2f7df6", fontWeight: 700, marginBottom: 12, fontSize: 12.5, letterSpacing: 2, textTransform: "uppercase" }}>Capabilities</p>
          <p>Network Solutions<br />RAN Design &amp; Optimization<br />5G Implementation<br />Performance Management<br />Technology Trials<br />Consulting &amp; Strategy</p>
        </div>
        <div>
          <p style={{ color: "#2f7df6", fontWeight: 700, marginBottom: 12, fontSize: 12.5, letterSpacing: 2, textTransform: "uppercase" }}>Contact</p>
          <p><a href="tel:+14255916842" style={{ color: PALE, textDecoration: "none", fontSize: 17, fontWeight: 600 }}>+1 (425) 591-6842</a></p>
          <p style={{ marginTop: 6 }}>
            <a href="mailto:rajanbabu@oneworldprofessionals.org" style={{ color: "#c7d6f2", textDecoration: "none" }}>rajanbabu@oneworldprofessionals.org</a><br />
            Sammamish, WA
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1150, margin: "26px auto 0", padding: "0 28px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ flex: 1, height: 1, background: "rgba(199,214,242,0.14)" }} />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(47,125,246,0.7)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /></svg>
        <div style={{ flex: 1, height: 1, background: "rgba(199,214,242,0.14)" }} />
      </div>

      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "18px 28px 30px", display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", fontSize: 12.5, opacity: 0.75 }}>
        <p style={{ margin: 0 }}>© One World Professionals · Sammamish, Washington</p>
        <p style={{ margin: 0 }}>Managed by <a href="https://auotam.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#2f7df6", textDecoration: "none", fontWeight: 600 }}>AUOTAM</a></p>
      </div>
    </footer>
  );
}
