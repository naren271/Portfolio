import type { Metadata } from "next";
import { Anton, Anybody, Inter, Josefin_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StaggeredMenu from "@/components/StaggeredMenu";
import Footer from "@/components/Footer";
import Robot from "@/components/Robot";
import { site } from "@/data/site";
import { works } from "@/data/work";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-title" }); // the title face: its width axis sets 3D wide over ARTIST
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", preload: false }); // the large 6 in About
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin" }); // project titles and the About line

export const metadata: Metadata = {
  title: `${site.fullName} — ${site.title}`,
  description: `${site.title}. ${site.tagline}`,
  // The public address, set by the deploy workflow, so shared links show a preview image
  metadataBase: process.env.SITE_ORIGIN ? new URL(process.env.SITE_ORIGIN) : undefined,
  openGraph: { images: [works[0].cover] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${josefin.variable} ${anybody.variable} ${anton.variable}`}>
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
