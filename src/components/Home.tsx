import Link from "next/link";
import type { ReactNode } from "react";
import { GsPipeline, RygerPlatform, VtPhilosophy } from "./Diagrams";
import { Shot } from "./Shot";
import {
  accomplishments,
  approach,
  contact,
  grocerySidekick,
  hero,
  perspective,
  readmystrip,
  rygerPlatform,
  rygerRecruiter,
  rygerResume,
  selectedWork,
  site,
  verateach,
  type Link as ExtLink,
} from "@/lib/site";

/* Rendered widths. Content is at most 1160px wide (1240 less the gutters). */
const W = {
  full: "(max-width: 1240px) 100vw, 1160px",
  twoThirds: "(max-width: 759px) 100vw, (max-width: 1240px) 66vw, 770px",
  third: "(max-width: 759px) 50vw, (max-width: 1240px) 33vw, 385px",
  half: "(max-width: 759px) 100vw, (max-width: 1240px) 50vw, 580px",
  phone: "(max-width: 759px) 33vw, (max-width: 1099px) 30vw, 180px",
};

function ContactActions({ withAddress = true }: { withAddress?: boolean }) {
  return (
    <div className="ctas">
      <a className="btn btn-primary" href={`mailto:${site.email}`}>
        Email
      </a>
      <a className="btn btn-secondary" href={site.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      {withAddress && <span className="addr">{site.email}</span>}
    </div>
  );
}

function Caps({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <ul className="caps">
      {items.map((c) => (
        <li key={c.title}>
          <b>{c.title}</b>
          <span>{c.body}</span>
        </li>
      ))}
    </ul>
  );
}

function LinkRow({ caseHref, caseLabel, links }: { caseHref: string; caseLabel: string; links: readonly ExtLink[] }) {
  return (
    <div className="linkrow">
      <Link className="more" href={caseHref} style={{ color: "var(--accent)" }}>
        {caseLabel}
      </Link>
      {links.map((l) => (
        <a key={l.href} className="ext" href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label}
        </a>
      ))}
    </div>
  );
}

function ChapterHead({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <div className="chead">
      <div>
        <p className="kicker">{kicker}</p>
        <h3 className="title" id={id}>
          {title}
        </h3>
      </div>
      <div>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <div className="wrap">
      <section className="hero" aria-labelledby="hero-name">
        <div>
          <h1 id="hero-name">{hero.name}</h1>
          <ul className="disciplines" aria-label="Disciplines">
            {hero.disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="intro">
          {hero.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ContactActions />
        </div>
      </section>

      <div className="collage" role="group" aria-label="Screens from five products">
        <Shot zoom={false} image="vtLesson" className="c1" eager sizes="(max-width: 759px) 100vw, (max-width: 1240px) 53vw, 620px" />
        <Shot zoom={false} image="ryMatch" className="c2" sizes="(max-width: 759px) 100vw, (max-width: 1240px) 44vw, 510px" />
        <Shot zoom={false} image="rrFit" className="c3" sizes="(max-width: 759px) 1px, (max-width: 1240px) 40vw, 465px" />
        <Shot zoom={false} image="rmsResults" className="c4" phone sizes="(max-width: 759px) 50vw, 130px" />
        <Shot zoom={false} image="gsResult" className="c5" phone sizes="(max-width: 759px) 50vw, 130px" />
      </div>

      <ul className="proof" aria-label="Selected accomplishments">
        {accomplishments.map((a) => (
          <li key={a.value}>
            <b className="v">{a.value}</b>
            <span className="l">{a.label}</span>
          </li>
        ))}
      </ul>

      <div className="sectionhead" id="work">
        <h2>{selectedWork.title}</h2>
        <p>{selectedWork.intro}</p>
      </div>
    </div>
  );
}

export function VeraTeachChapter() {
  const v = verateach;
  return (
    <section className="chap t-vt" aria-labelledby="vt-title">
      <div className="wrap">
        <ChapterHead id="vt-title" kicker={v.kicker} title={v.title}>
          <p>{v.body}</p>
          <p className="quote">{v.quote}</p>
        </ChapterHead>
        <div className="vtg">
          <Shot image="vtLesson" className="main" sizes={W.twoThirds} />
          <div className="side">
            <Shot image="vtQuiz" sizes={W.third} />
            <Shot image="vtPublish" sizes={W.third} />
          </div>
        </div>
        <div className="vtg2">
          <Shot image="vtUnit" sizes={W.half} />
          <Shot image="vtGrading" sizes={W.half} />
        </div>
        <Caps items={v.capabilities} />
        <VtPhilosophy />
        <LinkRow caseHref="/work/verateach" caseLabel="VeraTeach case study" links={v.links} />
      </div>
    </section>
  );
}

export function RygerChapters() {
  return (
    <>
      <section className="chap t-rp" aria-labelledby="rp-title">
        <div className="wrap">
          <ChapterHead id="rp-title" kicker={rygerPlatform.kicker} title={rygerPlatform.title}>
            <p>{rygerPlatform.body}</p>
          </ChapterHead>
          <RygerPlatform />
          <div className="linkrow">
            <Link className="more" href="/work/ryger" style={{ color: "var(--accent)" }}>
              Ryger platform
            </Link>
          </div>
        </div>
      </section>

      <section className="chap t-rr" aria-labelledby="rr-title">
        <div className="wrap">
          <ChapterHead id="rr-title" kicker={rygerResume.kicker} title={rygerResume.title}>
            <p>{rygerResume.body}</p>
          </ChapterHead>
          <div className="rrg">
            <div className="stack">
              <Shot image="rrFit" className="a" sizes="(max-width: 1099px) 100vw, 560px" />
              <Shot image="rrStory" className="b" sizes="560px" />
            </div>
            <Shot image="rrResume" className="r1" sizes="(max-width: 759px) 62vw, (max-width: 1099px) 54vw, 350px" />
            <Shot image="rrImprove" className="r2 center" phone sizes="(max-width: 759px) 38vw, (max-width: 1099px) 46vw, 200px" />
          </div>
          <Caps items={rygerResume.capabilities} />
          <LinkRow caseHref="/work/ryger-resume" caseLabel="Ryger Resume case study" links={rygerResume.links} />
        </div>
      </section>

      <section className="chap t-ry" aria-labelledby="ry-title">
        <div className="wrap">
          <ChapterHead id="ry-title" kicker={rygerRecruiter.kicker} title={rygerRecruiter.title}>
            <p>{rygerRecruiter.body}</p>
          </ChapterHead>
          <div className="ryg">
            <Shot image="ryMatch" className="main" sizes={W.twoThirds} />
            <Shot image="ryReview" className="side" sizes={W.third} />
          </div>
          <Caps items={rygerRecruiter.capabilities} />
          <LinkRow caseHref="/work/ryger-recruiter" caseLabel="Ryger Recruiter case study" links={rygerRecruiter.links} />
        </div>
      </section>
    </>
  );
}

export function ReadMyStripChapter() {
  const r = readmystrip;
  return (
    <section className="chap t-rms" aria-labelledby="rms-title">
      <div className="wrap">
        <ChapterHead id="rms-title" kicker={r.kicker} title={r.title}>
          <p>{r.body}</p>
        </ChapterHead>
        <div className="split">
          <div className="phones">
            <Shot image="rmsScan" phone sizes={W.phone} />
            <Shot image="rmsResults" phone sizes={W.phone} />
            <Shot image="rmsTreatment" phone sizes={W.phone} />
          </div>
          <ul className="feat">
            {r.features.map((f) => (
              <li key={f.title}>
                <b>{f.title}</b>
                <span>{f.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="ms">
          <div className="label">
            <h4>{r.studio.title}</h4>
            <p>{r.studio.body}</p>
          </div>
          <Shot image="msScanReview" className="a" sizes={W.twoThirds} />
          <Shot image="msChartCheck" className="b" sizes={W.third} />
        </div>
        <LinkRow caseHref="/work/readmystrip" caseLabel="ReadMyStrip case study" links={r.links} />
      </div>
    </section>
  );
}

export function GrocerySidekickChapter() {
  const g = grocerySidekick;
  return (
    <section className="chap t-gs" aria-labelledby="gs-title">
      <div className="wrap">
        <ChapterHead id="gs-title" kicker={g.kicker} title={g.title}>
          <p>{g.body}</p>
        </ChapterHead>
        <div className="split">
          <div className="phones">
            <Shot image="gsResult" phone sizes={W.phone} />
            <Shot image="gsAlternatives" phone sizes={W.phone} />
            <Shot image="gsIngredients" phone sizes={W.phone} />
          </div>
          <ul className="gsstats">
            {g.stats.map((s) => (
              <li key={s.value}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <GsPipeline />
        <LinkRow caseHref="/work/grocery-sidekick" caseLabel="Grocery Sidekick case study" links={g.links} />
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="band t-paper" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="ophead">
          <h2 id="approach-title">{approach.title}</h2>
          <p>{approach.intro}</p>
        </div>
        <ol className="cycle">
          {approach.stages.map((s) => (
            <li key={s.stage}>
              <p className="n">{s.stage}</p>
              <b>{s.title}</b>
              <span>{s.body}</span>
            </li>
          ))}
        </ol>
        <ul className="principles">
          {approach.principles.map((p) => (
            <li key={p.title}>
              <b>{p.title}:</b> {p.body}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Perspective() {
  return (
    <section id="perspective" className="band ins t-ink" aria-labelledby="perspective-title">
      <div className="wrap">
        <h2 id="perspective-title">{perspective.title}</h2>
        <ul className="insg">
          {perspective.items.map((i) => (
            <li key={i.title}>
              <b>{i.title}</b>
              <span>{i.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="band contact" aria-labelledby="contact-title">
      <div className="wrap row">
        <div>
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.body}</p>
          <span className="addr">{site.email}</span>
        </div>
        <ContactActions withAddress={false} />
      </div>
    </section>
  );
}
