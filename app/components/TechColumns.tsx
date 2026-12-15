import { tech } from "../content";

/** Three columns drifting in alternate directions, faded top and bottom. */
export default function TechColumns() {
  return (
    <div className="tech-mask mt-12 grid h-[420px] grid-cols-3 gap-4 overflow-hidden">
      {[0, 1, 2].map((c) => {
        const col = tech.filter((_, i) => i % 3 === c);
        return (
          <ul key={c} className={`tech-col ${c === 1 ? "tech-col-down" : ""}`}>
            {[...col, ...col].map((t, i) => (
              <li key={i} aria-hidden={i >= col.length} className="bento mb-4 flex h-28 items-center justify-center p-3 text-center font-display font-semibold tracking-tight">{t}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
