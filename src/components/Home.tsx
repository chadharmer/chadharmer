import Link from "next/link";
import type { ReactNode } from "react";
import { Decision } from "./Decision";
import { Evolution } from "./Evolution";
import { StoryCards } from "./StoryCards";
import { GsPipeline, RygerPlatform, VtPhilosophy } from "./Diagrams";
import { Shot } from "./Shot";
import {
  accomplishments,
  approach,
  beyondPrototype,
  contact,
  evolutionTitle,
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

/* Shared by the homepage (inside the hero, before the product showcase) and
   /work (above the product families). Only the homepage links on to /work. */
export function BeyondPrototype({ home = false }: { home?: boolean }) {
  const b = beyondPrototype;
  return (
    <section className={home ? "beyond beyond-home" : "beyond"} aria-labelledby="beyond-title">
      <h2 id="beyond-title">{b.title}</h2>
      <div className="copy">
        {b.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {home && (
          <Link className="quiet" href={b.homeLink.href}>
            {b.homeLink.label}
          </Link>
        )}
      </div>
    </section>
  );
}

/* Why the product exists, at the top of its chapter: labeled so a reader
   scanning the page finds the problem before the features. */
function Problem({ paragraphs, quote }: { paragraphs: readonly string[]; quote?: string }) {
  return (
    <>
      <p className="plabel">The problem</p>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {quote && <p className="quote">{quote}</p>}
    </>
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

      <ul className="proof" aria-label="Selected accomplishments">
        {accomplishments.map((a) => (
          <li key={a.value}>
            <b className="v">{a.value}</b>
            <span className="l">{a.label}</span>
          </li>
        ))}
      </ul>

      <BeyondPrototype home />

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
          <Problem paragraphs={v.problem} />
        </ChapterHead>
        <Shot image="vtLesson" browser sizes={W.full} />
        <Caps items={v.capabilities} />
        <StoryCards stories={v.stories} title={evolutionTitle} />
        <div className="after-stories">
          <VtPhilosophy />
        </div>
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
            <Problem paragraphs={rygerResume.problem} />
          </ChapterHead>
          <Shot image="rrFit" browser sizes={W.full} />
          <Evolution e={rygerResume.evolution} />
          <Caps items={rygerResume.capabilities} />
          <LinkRow caseHref="/work/ryger-resume" caseLabel="Ryger Resume case study" links={rygerResume.links} />
        </div>
      </section>

      <section className="chap t-ry" aria-labelledby="ry-title">
        <div className="wrap">
          <ChapterHead id="ry-title" kicker={rygerRecruiter.kicker} title={rygerRecruiter.title}>
            <Problem paragraphs={rygerRecruiter.problem} quote={rygerRecruiter.goal} />
          </ChapterHead>
          <StoryCards stories={rygerRecruiter.problems} />
          <div className="after-stories">
            <Shot image="ryMatch" browser sizes={W.full} />
          </div>
          <Decision d={rygerRecruiter.decision} />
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
          <Problem paragraphs={r.problem} />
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
        <StoryCards stories={r.stories} title={evolutionTitle} />
        <div className="ms">
          <div className="label">
            <h4>{r.studio.title}</h4>
            <p>{r.studio.body}</p>
          </div>
          <Shot image="msScanReview" browser sizes={W.full} />
        </div>
        <div className="lessons">
          <p className="plabel">Lessons learned</p>
          <p className="quote">{r.lessons.title}</p>
          <p>{r.lessons.body}</p>
          <p className="personal">{r.lessons.personal}</p>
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
          <Problem paragraphs={g.problem} />
        </ChapterHead>
        <div className="split">
          <div className="phones">
            <Shot image="gsResult" phone sizes={W.phone} />
            <Shot image="gsAlternatives" phone sizes={W.phone} />
            <Shot image="gsIngredients" phone sizes={W.phone} />
          </div>
          <ul className="feat">
            {g.capabilities.map((f) => (
              <li key={f.title}>
                <b>{f.title}</b>
                <span>{f.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <StoryCards stories={g.stories} title={evolutionTitle} />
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
        <ul className="practices">
          {approach.practices.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              <span>{p.body}</span>
              <p className="ex">
                <i>In practice</i>
                {p.example}
              </p>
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
