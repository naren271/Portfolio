import Rich from "./Rich";

type Entry = { role: string; place: string; when: string; note?: string };

/** Jobs or studies, one under the other. Numbers such as 30+ stand out. */
export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="timeline">
      {entries.map((e) => (
        <li key={e.role} data-rise>
          <p className="tl-role">{e.role}</p>
          {(e.place || e.when) && (
            <p className="tl-place">
              {e.place}
              {e.when && <span className="tl-when">{e.when}</span>}
            </p>
          )}
          {e.note && <p className="tl-note"><Rich text={e.note} numbers /></p>}
        </li>
      ))}
    </ol>
  );
}
