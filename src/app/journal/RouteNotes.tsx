import { getTour, tours } from "@/data/tours";
import s from "./journal.module.css";
export default function RouteNotes({ slugs }: { slugs: string[] }) {
  const available = slugs.filter((slug) =>
    tours.some((t) => t.slug === slug && Array.isArray(t.stages)),
  );
  if (!available.length) return null;
  return (
    <>
      <h2>Compare the rides</h2>
      {available.map((slug) => {
        const t = getTour(slug);
        return (
          <div className={s.routes} key={slug}>
            <h3>
              <a href={t.path}>{t.name} ↗</a>
            </h3>
            <p>
              {t.type} · {t.level} · {t.duration}
              {t.km != null && " · " + t.km + " km"}
              {t.ascent != null && " · " + t.ascent + " m ascent"}
            </p>
            <p>{t.description}</p>
            {t.stages.length > 1 && (
              <details>
                <summary>View stages from {t.start}</summary>
                <ol>
                  {t.stages.map((stage, i) => (
                    <li key={i}>
                      {stage.title}
                      {stage.km != null && stage.km > 0
                        ? " · " + stage.km + " km"
                        : ""}
                      {stage.ascent != null && stage.ascent > 0
                        ? " · " + stage.ascent + " m ascent"
                        : ""}
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </div>
        );
      })}
      <p>
        Distances and climbing are approximate. Confirm the stages for your
        dates before making travel plans.
      </p>
    </>
  );
}
