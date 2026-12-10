import { evolutionTitle, type EvolutionStory, type StoryStep } from "@/lib/site";
import { VtOrchestration } from "./Diagrams";

function paragraphs(body: StoryStep["body"]) {
  return typeof body === "string" ? [body] : body;
}

function StepText({ s }: { s: StoryStep }) {
  return (
    <>
      {paragraphs(s.body).map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
      {s.points && (
        <ul className="evopoints">
          {s.points.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              <span>{p.body}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* The body of a story: numbered steps on a connecting line (or labeled
   columns when plain), then the result and any outcome figures. Shared by
   the single panel and the selectable story cards. */
export function StoryBody({ e }: { e: EvolutionStory }) {
  return (
    <>
      {e.plain ? (
        <div className="evopair" style={{ "--steps": e.steps.length } as React.CSSProperties}>
          {e.steps.map((s) => (
            <div key={s.label}>
              <p className="plabel">{s.label}</p>
              <StepText s={s} />
            </div>
          ))}
        </div>
      ) : (
        <ol className="evosteps" style={{ "--steps": e.steps.length } as React.CSSProperties}>
          {e.steps.map((s, i) => (
            <li key={s.label}>
              <b>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </b>
              <StepText s={s} />
            </li>
          ))}
        </ol>
      )}
      {e.diagram === "vt-orchestration" && <VtOrchestration />}
      {e.result && (
        <div className="evoresult">
          <p>{e.result}</p>
        </div>
      )}
      {e.stats && (
        <ul className="evostats">
          {e.stats.map((st) => (
            <li key={st.value}>
              <b>{st.value}</b>
              <span>{st.label}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* Customer discovery and product evolution, as a single panel. On the
   homepage it carries its own heading; in a case study the section heading
   supplies it. */
export function Evolution({ e, heading = true }: { e: EvolutionStory; heading?: boolean }) {
  return (
    <div className={heading ? "evo" : "evo plain"}>
      {heading && <h4>{evolutionTitle}</h4>}
      <StoryBody e={e} />
    </div>
  );
}
