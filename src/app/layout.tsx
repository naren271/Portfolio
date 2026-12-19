import type { Metadata } from "next";
import { Inter, Josefin_Sans, Roboto_Flex } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StaggeredMenu from "@/components/StaggeredMenu";
import Footer from "@/components/Footer";
import Robot from "@/components/Robot";
import { site } from "@/data/site";
import { works } from "@/data/work";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin" }); // project titles and the About line
const flex = Roboto_Flex({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--font-flex" }); // the name: its letters change width

export const metadata: Metadata = {
  title: `${site.fullName} — ${site.title}`,
  description: site.intro.join(" "),
  // The public address, set by the deploy workflow, so shared links show a preview image
  metadataBase: process.env.SITE_ORIGIN ? new URL(process.env.SITE_ORIGIN) : undefined,
  openGraph: { images: [works[0].cover] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${josefin.variable} ${flex.variable}`}>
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
