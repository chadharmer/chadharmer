import Link from "next/link";
import { caseOrder, caseStudyBySlug, type CaseStudy, type Diagram, type Figure, type Section } from "@/lib/case-studies";
import { Decision } from "./Decision";
import { Evolution } from "./Evolution";
import { GsPipeline, RygerPlatform, VtPhilosophy } from "./Diagrams";
import { Shot } from "./Shot";
import { images, type ImageKey } from "@/lib/images";

const FULL = "(max-width: 1240px) 100vw, 1160px";
/* Complete application windows, shown in the same browser frame as on the homepage. */
const WINDOWS: ReadonlySet<ImageKey> = new Set<ImageKey>(["vtLesson", "rrFit", "rrResume", "ryMatch", "msScanReview", "msChartCheck"]);
/* Web screenshots are never cropped. A tall one is shown narrower, centered,
   so it keeps its proportions without dominating the page. */
function WebShot({ image, sizes, eager }: { image: ImageKey; sizes: string; eager?: boolean }) {
  const aspect = images[image].width / images[image].height;
  const style = aspect < 1.4 ? { maxWidth: Math.round(720 * aspect), marginInline: "auto" } : undefined;
  return WINDOWS.has(image) ? (
    <Shot image={image} browser sizes={sizes} eager={eager} style={style} />
  ) : (
    <Shot image={image} natural sizes={sizes} eager={eager} style={style} />
  );
}

const HALF = "(max-width: 759px) 100vw, (max-width: 1240px) 50vw, 580px";

function FigureView({ figure }: { figure: Figure }) {
  let inner;
  switch (figure.kind) {
    case "wide":
      inner = (
        <div className="fig-wide">
          <WebShot image={figure.image} sizes={FULL} />
        </div>
      );
      break;
    case "pair":
      inner = (
        <div className="fig-pair">
          {figure.images.map((i) => (
            <WebShot key={i} image={i} sizes={HALF} />
          ))}
        </div>
      );
      break;
    case "phones":
      inner = (
        <div className="phones" style={{ "--n": figure.images.length, maxWidth: figure.images.length * 230 } as React.CSSProperties}>
          {figure.images.map((i) => (
            <Shot key={i} image={i} phone sizes="(max-width: 759px) 45vw, 230px" />
          ))}
        </div>
      );
      break;
    case "aside":
      inner = <Shot image={figure.image} natural sizes="(max-width: 759px) 100vw, 420px" />;
      break;
  }
  return (
    <figure className={figure.kind === "aside" ? "aside" : "case-figure"}>
      {inner}
      {figure.caption && <figcaption>{figure.caption}</figcaption>}
    </figure>
  );
}

function DiagramView({ diagram }: { diagram: Diagram }) {
  return (
    <div className="diagram">
      {diagram === "vt-philosophy" && <VtPhilosophy withIntro={false} />}
      {diagram === "ryger-platform" && <RygerPlatform />}
      {diagram === "gs-pipeline" && <GsPipeline />}
    </div>
  );
}

function SectionView({ s }: { s: Section }) {
  const aside = s.figure?.kind === "aside" ? s.figure : undefined;
  const body = s.body && (
    <div className="body">
      {s.body.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
  return (
    <section className="csec" aria-labelledby={`s-${s.id}`}>
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 id={`s-${s.id}`}>{s.title}</h2>
          </div>
          {!aside && body}
        </div>
        {aside && (
          <div className="withaside" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            {body}
            <FigureView figure={aside} />
          </div>
        )}
        {s.diagram && <DiagramView diagram={s.diagram} />}
        {s.decision && <Decision d={s.decision} heading={false} />}
        {s.evolution && <Evolution e={s.evolution} heading={false} />}
        {s.stats && (
          <ul className="stats" style={{ "--n": s.stats.length } as React.CSSProperties}>
            {s.stats.map((st) => (
              <li key={st.value}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </li>
            ))}
          </ul>
        )}
        {s.points && (
          <ul className="points" style={{ "--n": s.points.length <= 3 ? s.points.length : 4 } as React.CSSProperties}>
            {s.points.map((p) => (
              <li key={p.title}>
                <b>{p.title}</b>
                <span>{p.body}</span>
              </li>
            ))}
          </ul>
        )}
        {s.figure && !aside && <FigureView figure={s.figure} />}
      </div>
    </section>
  );
}

export function CaseStudyView({ c }: { c: CaseStudy }) {
  const i = caseOrder.indexOf(c.slug as (typeof caseOrder)[number]);
  const prev = caseStudyBySlug(caseOrder[(i - 1 + caseOrder.length) % caseOrder.length]);
  const next = caseStudyBySlug(caseOrder[(i + 1) % caseOrder.length]);

  return (
    <article className={`t-${c.theme}`}>
      <header className="case-hero">
        <div className="wrap">
          <Link className="crumb" href="/work">
            ← All work
          </Link>
          <div className="chead" style={{ marginBottom: 0 }}>
            <div>
              <p className="kicker">{c.kicker}</p>
              <h1>{c.title}</h1>
            </div>
            <div className="summary">
              {c.summary.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {c.links.length > 0 && (
                <div className="linkrow" style={{ marginTop: 18 }}>
                  {c.links.map((l) => (
                    <a key={l.href} className="ext" href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <dl className="facts">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          {c.hero.kind === "wide" ? (
            <div className="case-figure fig-wide">
              <WebShot image={c.hero.image} eager sizes={FULL} />
            </div>
          ) : c.hero.kind === "pair" ? (
            <div className="case-figure fig-pair">
              {c.hero.images.map((im, n) => (
                <WebShot key={im} image={im} eager={n === 0} sizes={HALF} />
              ))}
            </div>
          ) : c.hero.kind === "phones" ? (
            <div className="case-figure phones" style={{ "--n": c.hero.images.length } as React.CSSProperties}>
              {c.hero.images.map((im, n) => (
                <Shot key={im} image={im} phone eager={n < 2} sizes="(max-width: 759px) 25vw, (max-width: 1240px) 24vw, 280px" />
              ))}
            </div>
          ) : null}
        </div>
      </header>

      {c.sections.map((s) => (
        <SectionView key={s.id} s={s} />
      ))}

      {c.insight && (
        <section className="insight" aria-label="Professional insight">
          <div className="wrap">
            <p className="eyebrow">{c.insight.eyebrow ?? "Insight"}</p>
            <blockquote>{c.insight.title}</blockquote>
            {c.insight.body && <p>{c.insight.body}</p>}
          </div>
        </section>
      )}

      <nav className="nextcase t-ink" aria-label="More case studies">
        <div className="wrap">
          {prev && (
            <Link href={`/work/${prev.slug}`}>
              <small>Previous</small>
              <b>{prev.name}</b>
            </Link>
          )}
          {next && (
            <Link href={`/work/${next.slug}`} className="r">
              <small>Next</small>
              <b>{next.name}</b>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
