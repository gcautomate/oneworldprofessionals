export const metadata = { title: "Contact Us", description: "Contact One World Professionals — +1 (425) 591-6842, rajanbabu@oneworldprofessionals.org, Sammamish WA. Schedule a consultation.", alternates: { canonical: "/contact" } };

const NAVY = "#0a2e6e";
const INK = "#141c2b";
const MUTED = "#55617a";

export default function Contact() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "140px 24px 90px" }}>
      <p style={{ color: NAVY, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— We respond personally</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.1rem)", color: INK, marginBottom: 18 }}>Let&rsquo;s connect</h1>
      <p style={{ fontSize: 17.5, lineHeight: 1.85, maxWidth: 640, color: "#3d4a5c" }}>
        Tell us about your network, your project, or the problem you&rsquo;re trying to solve.
        We&rsquo;ll schedule a consultation and outline the solutions that fit — plainly, without obligation.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginTop: 40 }}>
        <div style={{ background: "white", borderRadius: 14, padding: "26px 24px", boxShadow: "0 4px 18px rgba(10,46,110,0.07)", border: "1px solid rgba(10,46,110,0.06)" }}>
          <h2 style={{ fontSize: 19, color: NAVY, marginBottom: 12 }}>Phone</h2>
          <p style={{ fontSize: 17 }}><a href="tel:+14255916842" style={{ color: INK, textDecoration: "none", fontWeight: 600 }}>+1 (425) 591-6842</a></p>
        </div>
        <div style={{ background: "white", borderRadius: 14, padding: "26px 24px", boxShadow: "0 4px 18px rgba(10,46,110,0.07)", border: "1px solid rgba(10,46,110,0.06)" }}>
          <h2 style={{ fontSize: 19, color: NAVY, marginBottom: 12 }}>Email</h2>
          <p style={{ fontSize: 15.5, wordBreak: "break-all" }}><a href="mailto:rajanbabu@oneworldprofessionals.org" style={{ color: INK, textDecoration: "none", fontWeight: 600 }}>rajanbabu@oneworldprofessionals.org</a></p>
        </div>
        <div style={{ background: "white", borderRadius: 14, padding: "26px 24px", boxShadow: "0 4px 18px rgba(10,46,110,0.07)", border: "1px solid rgba(10,46,110,0.06)" }}>
          <h2 style={{ fontSize: 19, color: NAVY, marginBottom: 12 }}>Location</h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.8 }}>Sammamish, WA<br /><span style={{ color: MUTED, fontSize: 14.5 }}>Serving clients globally</span></p>
        </div>
      </div>

      <div style={{ marginTop: 40, background: "#eef2fa", borderRadius: 16, padding: "30px 28px" }}>
        <h2 style={{ fontSize: 20, color: INK, marginBottom: 10 }}>What happens next</h2>
        <p style={{ fontSize: 15.5, lineHeight: 1.8, color: "#3d4a5c", margin: 0 }}>
          Reach out by phone or email and we&rsquo;ll schedule a consultation. Our team works with you to
          understand your needs and outline the best solutions — whether that&rsquo;s a RAN optimization program,
          a 5G deployment, or a strategic roadmap for what your network becomes next.
        </p>
      </div>
    </main>
  );
}
