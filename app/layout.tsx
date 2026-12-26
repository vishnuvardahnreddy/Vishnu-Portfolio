import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

const title = "Vishnu Vardhan Reddy, aeronautical engineering";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title, description: profile.description },
  twitter: { card: "summary_large_image", title, description: profile.description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  description: profile.description,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github],
  affiliation: { "@type": "CollegeOrUniversity", name: "Parul University" },
  worksFor: { "@type": "Organization", name: "PRYM Aerospace" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} scroll-smooth antialiased motion-reduce:scroll-auto`}>
      <body className="bg-white text-carbon">
        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
        {children}
      </body>
    </html>
  );
}
