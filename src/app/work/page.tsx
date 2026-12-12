import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `All Work — ${site.fullName}`,
  description: `Every project by ${site.fullName}: environments, product visualisation, interiors and concept art.`,
};

export default function WorkPage() {
  return (
    <main className="work-page">
      <div className="container">
        <header className="w-head">
          <span className="eyebrow">Portfolio</span>
          <h1>All Work</h1>
          <p>{site.projectsLead}</p>
        </header>
        <WorkGrid />
      </div>
    </main>
  );
}
