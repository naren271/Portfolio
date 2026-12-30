import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Gallery from "@/components/Gallery";
import { ArrowIcon, ArtStationIcon } from "@/components/Icons";
import { works, getWork } from "@/data/work";
import { site } from "@/data/site";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const w = getWork((await params).slug);
  if (!w) return {};
  return {
    title: `${w.title} — ${site.fullName}`,
    description: w.description[0],
    openGraph: { images: [w.cover] },
  };
}

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// The page frame is shared by every project; only the part below depends on the URL,
// so it sits in <Suspense> and navigating between projects stays instant.
export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <main className="project-page">
      <div className="container">
        <Link href="/#portfolio" className="btn btn-ghost back">
          ← Portfolio
        </Link>
        <Suspense
          fallback={<div className="pp-loading" aria-label="Loading project" />}
        >
          <Project params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function Project({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();

  const i = works.indexOf(w);
  const next = works[(i + 1) % works.length];
  const prev = works[(i - 1 + works.length) % works.length];

  return (
    <>
      <header className="pp-head">
        <p className="pp-category">{w.category}</p>
        <h1>{w.title}</h1>
        <p className="pp-sub">{w.subtitle}</p>
        {w.live && (
          <a href={w.live.href} className="btn btn-main pp-live" target="_blank" rel="noopener noreferrer">
            {w.live.label} <ArrowIcon />
          </a>
        )}
      </header>

      <Gallery media={w.media.slice(0, 1)} title={w.title} />

      <div className="pp-info">
        <div className="pp-desc">
          {w.description.map((d) => (
            <p key={d.slice(0, 24)}>{d}</p>
          ))}
        </div>
        <aside className="pp-facts">
          <dl>
            {w.published && (
              <div>
                <dt>Published</dt>
                <dd>{fmtDate(w.published)}</dd>
              </div>
            )}
            {w.software.length > 0 && (
              <div>
                <dt>Software</dt>
                <dd className="chips">
                  {w.software.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          {w.live && (
            <a href={w.live.href} className="btn btn-main" target="_blank" rel="noopener noreferrer">
              {w.live.label} <ArrowIcon />
            </a>
          )}
          {w.artstation && (
            <a
              href={w.artstation}
            className="btn btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArtStationIcon /> View on ArtStation
          </a>
          )}
        </aside>
      </div>

      <Gallery media={w.media.slice(1)} title={w.title} />

      <nav className="pp-next" aria-label="More projects">
        <Link prefetch={false} href={`/work/${prev.slug}`} className="pp-nav prev">
          <small>← Previous</small>
          <span>{prev.title}</span>
        </Link>
        <Link prefetch={false} href={`/work/${next.slug}`} className="pp-nav next">
          <div className="pp-nav-img">
            <Image
              src={next.cover}
              alt=""
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </div>
          <small>Next project →</small>
          <span>{next.title}</span>
        </Link>
      </nav>
    </>
  );
}
