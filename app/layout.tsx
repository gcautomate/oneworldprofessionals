import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"], style: ["normal", "italic"] });

const BASE = "https://oneworldprofessionals.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "One World Professionals — Telecom Network Solutions, RAN & 5G",
    template: "%s — One World Professionals",
  },
  description: "Rack-and-stack integration, RAN design and optimization, 5G implementation, performance management, and strategic telecom consulting — Sammamish, WA.",
  keywords: ["RAN design", "5G implementation", "network optimization", "telecom consulting", "rack and stack integration", "small cell deployment", "One World Professionals"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE,
    siteName: "One World Professionals",
    title: "One World Professionals — Empowering Global Solutions + Connected Future",
    description: "End-to-end telecom network solutions: RAN design, 5G implementation, performance management, and strategic consulting.",
    images: [{ url: "/img/hero.jpg", width: 1200, height: 630, alt: "One World Professionals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "One World Professionals — Telecom Network Solutions",
    description: "RAN design, 5G implementation, performance management, and strategic consulting.",
    images: ["/img/hero.jpg"],
  },
};

const JSONLD = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  name: "One World Professionals",
  description: "Telecom network solutions: rack-and-stack integration, RAN design and optimization, 5G implementation, performance management, technology trials, and strategic consulting.",
  url: BASE,
  telephone: "+1-425-591-6842",
  email: "rajanbabu@oneworldprofessionals.org",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sammamish",
    addressRegion: "WA",
    addressCountry: "US",
  },
  image: BASE + "/img/hero.jpg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body style={{ margin: 0 }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
