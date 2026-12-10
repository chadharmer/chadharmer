import type { DecisionStory } from "@/lib/site";

/* A product decision: the problem, the decision and its reasoning, and the
   outcome or trade-off. On the homepage it carries its own label and title,
   and an optional lead-in explaining why the decision mattered; in a case
   study the section heading supplies them. A note says how results were
   measured. */
export function Decision({ d, heading = true }: { d: DecisionStory; heading?: boolean }) {
  return (
    <div className={heading ? "decision" : "decision plain"}>
      {heading && (
        <>
          <p className="dlabel">{d.label ?? "Product decision"}</p>
          {d.lead ? (
            <>
              <h4>{d.lead.title}</h4>
              <div className="dlead">
                {d.lead.body.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
              <h5>{d.title}</h5>
            </>
          ) : (
            <h4>{d.title}</h4>
          )}
        </>
      )}
      {d.stats && (
        <ul className="dstats" aria-label="Evaluation results">
          {d.stats.map((s) => (
            <li key={s.value} className={s.key ? "key" : undefined}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      )}
      <dl>
        {d.steps.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.body}</dd>
          </div>
        ))}
      </dl>
      {d.note && <p className="dnote">{d.note}</p>}
    </div>
  );
}
