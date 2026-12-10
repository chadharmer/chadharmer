"use client";

import { Fragment, useId, useState } from "react";
import type { Story } from "@/lib/site";
import { StoryBody } from "./Evolution";

/* Several stories in one chapter. Every card stays visible with its title
   and what was accomplished; the selected story opens beneath the row (on
   phones, directly beneath its card). All text is in the HTML. */
export function StoryCards({ stories, title }: { stories: readonly Story[]; title?: string }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="stories">
      {title && <h4>{title}</h4>}
      <div className={`sgrid n${stories.length}`} style={{ "--n": stories.length } as React.CSSProperties}>
        {stories.map((s, i) => (
          <Fragment key={s.title}>
            <button
              type="button"
              className="scard"
              aria-expanded={open === i}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(i)}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <b>{s.title}</b>
              <span className="sum">{s.summary}</span>
              {s.highlight && (
                <span className="hl">
                  <strong>{s.highlight.value}</strong>
                  {s.highlight.label}
                </span>
              )}
            </button>
            <div id={`${id}-${i}`} className="spanel" role="region" aria-label={s.title} hidden={open !== i}>
              <StoryBody e={s} />
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
