import type { DecisionStory } from "@/lib/site";

/* A product decision: the problem, the decision and its reasoning, and the
   outcome or trade-off. On the homepage it carries its own label and title;
   in a case study the section heading supplies them. */
export function Decision({ d, heading = true }: { d: DecisionStory; heading?: boolean }) {
  return (
    <div className={heading ? "decision" : "decision plain"}>
      {heading && (
        <>
          <p className="dlabel">Product decision</p>
          <h4>{d.title}</h4>
        </>
      )}
      <dl>
        {d.steps.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
