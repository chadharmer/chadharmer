import Link from "next/link";
import { grocerySidekick, rygerPlatform, verateach } from "@/lib/site";

/* VeraTeach: each instructional principle mapped to the system behavior that
   enforces it, with the two architectural foundations beneath. */
export function VtPhilosophy({ withIntro = true }: { withIntro?: boolean }) {
  const p = verateach.philosophy;
  return (
    <div className={withIntro ? "p2a" : undefined}>
      {withIntro && (
        <>
          <h4>{p.title}</h4>
          <p>{p.intro}</p>
          <p className="quote">{verateach.quote}</p>
        </>
      )}
      <ul className="pmap" aria-label="Principles and the systems that enforce them">
        {p.map.map((m) => (
          <li key={m.system}>
            <p className="pr">{m.principle}</p>
            <div className="sy">
              <b>
                <span className="sr-only">Enforced by: </span>
                {m.system}
              </b>
              <span>{m.body}</span>
            </div>
          </li>
        ))}
      </ul>
      <ul className="found">
        {p.foundations.map((f) => (
          <li key={f.title}>
            <div>
              <i>Foundation</i>
              <b>{f.title}</b>
              <span>{f.body}</span>
            </div>
            {"stat" in f && f.stat && (
              <div className="stat">
                <strong>{f.stat.value}</strong>
                <small>{f.stat.label}</small>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Ryger: two products above one shared career intelligence layer. */
export function RygerPlatform({ linked = true }: { linked?: boolean }) {
  const href = { resume: "/work/ryger-resume", recruiter: "/work/ryger-recruiter" } as const;
  return (
    <div>
      <div className="prods">
        {rygerPlatform.products.map((p) =>
          linked ? (
            <Link key={p.name} href={href[p.tone]} className={`prod ${p.tone}`}>
              <b>{p.name}</b>
              <span>{p.body}</span>
            </Link>
          ) : (
            <div key={p.name} className={`prod ${p.tone}`}>
              <b>{p.name}</b>
              <span>{p.body}</span>
            </div>
          ),
        )}
      </div>
      <div className="conn" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="layer">
        <b>{rygerPlatform.layer.title}</b>
        <ul className="chips">
          {rygerPlatform.layer.items.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Grocery Sidekick: AI upstream, structure and validation, delivery without inference. */
export function GsPipeline() {
  return (
    <ol className="pipe">
      {grocerySidekick.pipeline.map((s) => (
        <li key={s.step}>
          <p className="n">{s.step}</p>
          <b>{s.title}</b>
          <span>{s.body}</span>
        </li>
      ))}
    </ol>
  );
}

/* VeraTeach: one coordinating prompt sets the plan; specialized prompts
   write each component inside it. */
export function VtOrchestration() {
  const o = verateach.orchestration;
  return (
    <div className="orch" aria-label="Prompt orchestration">
      <div className="orch-plan">
        <b>{o.plan.title}</b>
        <span>{o.plan.body}</span>
      </div>
      <p className="orch-link" aria-hidden="true">
        <span>{o.framework}</span>
      </p>
      <ul className="orch-parts">
        {o.parts.map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>
      <p className="orch-label">{o.partsLabel}</p>
    </div>
  );
}
