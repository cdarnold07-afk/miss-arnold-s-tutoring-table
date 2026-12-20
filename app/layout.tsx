import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table/"),
  title: {
    default: "Lexington SC Tutor | Miss Arnold's Tutoring Table",
    template: "%s",
  },
  description: "One-on-one reading and math tutoring in Lexington, SC for Grades 2–7, plus GED and adult math support in Lexington, West Columbia, and online.",
  openGraph: {
    title: "Lexington SC Tutor | Miss Arnold's Tutoring Table",
    description: "Personalized reading, math, GED, and adult tutoring in Lexington, South Carolina.",
    url: "https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table/",
    siteName: "Miss Arnold's Tutoring Table",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table/og.png?v=table", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miss Arnold's Tutoring Table",
    description: "Pull up a chair. Let’s figure it out together.",
    images: ["https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table/og.png?v=table"],
  },
  icons: {
    icon: "/miss-arnold-s-tutoring-table/favicon.svg",
    shortcut: "/miss-arnold-s-tutoring-table/favicon.svg",
  },
  verification: {
    google: "xWsx3TYH5_RwvtsU_Ki96HGd_ADdp2DWepING6X1Img",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
          "@context":"https://schema.org",
          "@type":"EducationalOrganization",
          name:"Miss Arnold's Tutoring Table",
          url:"https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table/",
          description:"Personalized one-on-one reading and math tutoring for Grades 2–7, GED students, and adult learners.",
          areaServed:[{"@type":"City",name:"Lexington, South Carolina"},{"@type":"City",name:"West Columbia, South Carolina"}],
          logo:"https://cdarnold07-afk.github.io/miss-arnold-s-tutoring-table/wordmark.svg",
          founder:{"@type":"Person",name:"Claire Arnold"},
          knowsAbout:["Reading tutoring","Math tutoring","GED preparation","Adult math education","Dyslexia-aware instruction"],
          priceRange:"$40 per hour"
        })}} />
        {children}
      </body>
    </html>
  );
}
