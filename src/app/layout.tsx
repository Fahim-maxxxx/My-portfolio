import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";
import "@/styles/globals.css";

// Self-hosted variable fonts (no build-time network dependency, no third-party requests)
const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-display",
});

const figtree = localFont({
  src: "../fonts/figtree-latin-wght-normal.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-body",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — AI Product Builder`,
  description:
    "Personal portfolio of Fahim Shariar, an AI product builder and full-stack developer creating accessibility and healthcare technology including Transify Care.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} — AI Product Builder`,
    description:
      "AI product builder focused on accessibility and healthcare technology. Creator of Transify Care.",
    url: "/",
    siteName: profile.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: profile.portrait.ogSrc,
        width: 1200,
        height: 630,
        alt: profile.portrait.heroAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI Product Builder`,
    description:
      "AI product builder focused on accessibility and healthcare technology. Creator of Transify Care.",
    images: [profile.portrait.ogSrc],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E3E8EF" },
    { media: "(prefers-color-scheme: dark)", color: "#141D2B" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('fahim-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.roleSummary,
    url: siteUrl,
    image: `${siteUrl}${profile.portrait.src}`,
    sameAs: [profile.socials.linkedin, profile.socials.github],
    knowsAbout: profile.tickerSkills,
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${figtree.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // Escape '<' so data can never close the script tag (defence in depth; data is static today)
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
