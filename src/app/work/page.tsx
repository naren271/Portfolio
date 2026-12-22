import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Portfolio — ${site.fullName}`,
  description: `Every project by ${site.fullName}: architecture, products, environments and films.`,
};

export default function WorkPage() {
  return (
    <main className="work-page">
      <div className="container">
        <header className="w-head">
          <h1>Portfolio</h1>
          <p>{site.projectsLead}</p>
        </header>
        <WorkGrid />
      </div>
    </main>
  );
}
