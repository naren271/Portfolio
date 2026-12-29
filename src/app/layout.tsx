import type { Metadata } from "next";
import localFont from "next/font/local"; // the font files live in src/fonts, so a build needs no connection to Google
import SmoothScroll from "@/components/SmoothScroll";
import StaggeredMenu from "@/components/StaggeredMenu";
import Footer from "@/components/Footer";
import Robot from "@/components/Robot";
import { site } from "@/data/site";
import { works } from "@/data/work";
import "./globals.css";

const montserrat = localFont({ src: "../fonts/montserrat.woff2", weight: "100 900", variable: "--font-montserrat" }); // Black for headings, Medium for subheadings, ExtraLight for text
const nameFace = localFont({ src: "../fonts/name.woff2", weight: "400", variable: "--font-display", preload: false }); // only his name on the badge: the letters of the film

export const metadata: Metadata = {
  title: `${site.fullName} — ${site.title}`,
  description: `${site.title}. ${site.tagline.replaceAll("**", "")}`,
  // The public address, set by the deploy workflow, so shared links show a preview image
  metadataBase: process.env.SITE_ORIGIN ? new URL(process.env.SITE_ORIGIN) : undefined,
  openGraph: { images: [works[0].cover] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} ${nameFace.variable}`}>
      <body>
        <SmoothScroll>
          <div id="top" aria-hidden="true" />
          <StaggeredMenu />
          {children}
          <Footer />
          <Robot />
        </SmoothScroll>
      </body>
    </html>
  );
}
