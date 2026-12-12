import type { Metadata } from "next";
import { Inter, Poppins, Josefin_Sans, Space_Grotesk, Roboto_Flex } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import StaggeredMenu from "@/components/StaggeredMenu";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins" });
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
// Variable font with weight + width axes — powers the stretchy hero name.
// (Optical size is left out: at huge sizes it turns the thinnest letters into invisible hairlines.)
const flex = Roboto_Flex({ subsets: ["latin"], axes: ["wdth"], variable: "--font-flex" });

export const metadata: Metadata = {
  title: `${site.fullName} — ${site.title}`,
  description: site.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${josefin.variable} ${grotesk.variable} ${flex.variable}`}
    >
      <body>
        <SmoothScroll>
          <div id="top" aria-hidden="true" />
          <div className="noise" aria-hidden="true" />
          <StaggeredMenu />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
