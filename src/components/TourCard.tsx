import {responsive} from "@/data/photos";
import { getTour, photo } from "@/data/tours";
export default function TourCard({
  slug,
  override, related = false,
}: {
  slug: string;
  override?: string; related?: boolean;
}) {
  const t = getTour(slug);
  const img = <img loading="lazy" {...responsive(override || photo(t.path, t.image),"(max-width:740px) 95vw, 32vw")} alt="" />;
  if (related)
    return (
      <a href={t.path}>
        {img}
        <div className="meta">
          <span>{t.type}</span>
          {t.duration}
        </div>
        <h3>{t.name}</h3>
        <p>{t.description}</p>
        <div className="meta">
          <span>{t.level}</span>Price on request
        </div>
      </a>
    );
  return (
    <a className="card" href={t.path}>
      {img}
      <div className="pad">
        <small>
          {t.type} · {t.duration}
        </small>
        <h3>{t.name} ↗</h3>
        <p>{t.description}</p>
        <div className="row stats">
          {t.km === null ? (
            <span>{t.high == null ? "Price on request" : "High point " + t.high.toLocaleString("en-US") + " m"}</span>
          ) : (
            <>
              <span>≈ {t.km} km</span>
              {t.ascent !== null && <span>↗ {t.ascent} m</span>}
            </>
          )}
          {t.level}
        </div>
      </div>
    </a>
  );
}
