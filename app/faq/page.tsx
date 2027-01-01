export const metadata = { title: "FAQs — Telecom Services Questions Answered", description: "Answers about One World Professionals — services, industries, quality standards, 5G approach, technology trials, and how to get started.", alternates: { canonical: "/faq" } };

const INK = "#141c2b";
const MUTED = "#55617a";
const NAVY = "#0a2e6e";

const FAQS: [string, string][] = [
  ["What services does One World Professionals offer?", "We provide a range of services including RAN design, optimization, 5G implementation, performance management, technology trials, and strategic consulting."],
  ["What industries do you serve?", "We serve various industries including telecommunications, energy, transportation, and IoT — offering tailored solutions to meet each sector's unique challenges."],
  ["How do you ensure the quality of your services?", "We adhere to rigorous quality standards and best practices in project management, ensuring timely delivery and exceptional results through continuous performance monitoring."],
  ["What is your approach to 5G technology?", "Our approach involves comprehensive design, deployment, and optimization of 5G networks, ensuring seamless integration with existing infrastructure and superior performance."],
  ["Can you assist with technology trials?", "Yes — we have extensive experience conducting technology trials and integration for various telecom standards, ensuring that your solutions are up-to-date and effective."],
  ["How do you incorporate sustainability into your projects?", "We prioritize sustainable practices by integrating eco-friendly technologies and compliance measures, helping clients minimize their environmental impact."],
  ["What sets One World Professionals apart from competitors?", "Our unique combination of global expertise, innovative solutions, and a collaborative approach allows us to deliver customized services that truly meet our clients' needs."],
  ["How can I get started with your services?", "Reach out through our Contact page to schedule a consultation — our team will work with you to understand your needs and outline the best solutions."],
];


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Faq() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "140px 24px 90px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <p style={{ color: NAVY, fontSize: 13.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 12 }}>— Frequently asked questions</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4.4vw,3.1rem)", color: INK, margin: "0 0 14px" }}>Straight answers</h1>
      <p style={{ fontSize: 16.5, lineHeight: 1.75, color: MUTED, margin: "0 0 40px" }}>The questions our customers ask most — answered plainly.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {FAQS.map(([q, a], i) => (
          <details key={q} style={{ background: "white", borderRadius: 14, border: "1px solid rgba(10,46,110,0.08)", padding: "20px 24px", boxShadow: "0 2px 10px rgba(10,46,110,0.04)" }}>
            <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 16, color: INK, lineHeight: 1.5, listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
              <span><span style={{ color: "#2f7df6", fontSize: 13, marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>{q}</span>
              <span style={{ color: "#2f7df6", fontSize: 20, flexShrink: 0 }}>+</span>
            </summary>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: MUTED, margin: "14px 0 0" }}>{a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
