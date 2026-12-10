import { evolutionTitle, type EvolutionStory } from "@/lib/site";

/* Customer discovery and product evolution: numbered steps on a connecting
   line, then the result. On the homepage it carries its own heading; in a
   case study the section heading supplies it. */
export function Evolution({ e, heading = true }: { e: EvolutionStory; heading?: boolean }) {
  return (
    <div className={heading ? "evo" : "evo plain"} style={{ "--steps": e.steps.length } as React.CSSProperties}>
      {heading && <h4>{evolutionTitle}</h4>}
      <ol className="evosteps">
        {e.steps.map((s, i) => (
          <li key={s.label}>
            <b>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </b>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="evoresult">
        <p>{e.result}</p>
      </div>
    </div>
  );
}
