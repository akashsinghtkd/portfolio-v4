import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { personalInfo, skillGroups } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Senior Full Stack Developer and Tech Lead with 6+ years shipping production " +
  "web and e-commerce systems. 50+ applications and 30+ CMS platforms delivered " +
  "across seven countries with Laravel, Node.js, React and AI integration.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} — Senior Full Stack Developer & Tech Lead`,
    template: `%s — ${personalInfo.name}`,
  },
  description,
  applicationName: `${personalInfo.name} Portfolio`,
  authors: [{ name: personalInfo.name, url: siteUrl }],
  creator: personalInfo.name,
  keywords: [
    "Akash Singh",
    "Senior Full Stack Developer",
    "Tech Lead",
    "Laravel Developer",
    "PHP Developer",
    "React Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "AI Integration",
    "OpenAI API",
    "RAG",
    "Shopify Plus",
    "WordPress Developer",
    "Lucknow",
    "India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: `${personalInfo.name} — Portfolio`,
    title: `${personalInfo.name} — Senior Full Stack Developer & Tech Lead`,
    description,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} — Senior Full Stack Developer & Tech Lead`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

/** Structured data so Google and LLM crawlers can read the profile as a Person. */
function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    url: siteUrl,
    email: `mailto:${personalInfo.email}`,
    telephone: personalInfo.phoneHref.replace("tel:", ""),
    jobTitle: personalInfo.title,
    description: personalInfo.bio,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    sameAs: [personalInfo.github, personalInfo.linkedin],
    worksFor: {
      "@type": "Organization",
      name: "Jamtech Technologies Pvt. Ltd.",
    },
    knowsAbout: skillGroups.flatMap((g) => g.skills),
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`no-js ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Runs before paint: strips the no-JS fallback so entry animations play. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.remove('no-js');" +
              // Repeat visit in this tab: skip the intro before anything paints.
              "try{if(sessionStorage.getItem('intro'))" +
              "document.documentElement.classList.add('intro-seen')}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
