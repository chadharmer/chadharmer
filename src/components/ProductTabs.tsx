"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type ProductTab = {
  /* The chapter's anchor: /#ryger-recruiter opens that product. */
  id: string;
  name: string;
  /* Domain and platform, so all five products read at a glance. */
  sub: string;
  /* Theme class whose colors mark the tab. */
  theme: string;
  panel: ReactNode;
};

/* Selected work: one product chapter at a time, chosen from tabs that name
   every product and its domain. Every chapter stays in the HTML (hidden, not
   removed), anchors open the matching product, and Previous and Next return
   the reader to the top of the new chapter. */
export function ProductTabs({ items }: { items: readonly ProductTab[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const top = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const fromHash = useCallback(() => {
    const i = items.findIndex((t) => `#${t.id}` === window.location.hash);
    if (i >= 0) {
      setActive(i);
      requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
    }
  }, [items]);

  useEffect(() => {
    /* The address is only known in the browser: read it after hydration. */
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [fromHash]);

  const select = (i: number, scroll = false) => {
    setActive(i);
    history.replaceState(null, "", `#${items[i].id}`);
    if (scroll) {
      top.current?.scrollIntoView({ block: "start" });
      /* The button that was pressed is now hidden: keep focus on the new tab. */
      tabs.current[i]?.focus({ preventScroll: true });
    }
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = items.length;
    const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="ptabs" ref={top}>
      <div className="wrap">
        <div className="ptablist" role="tablist" aria-label="Products">
          {items.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              className={`ptab ${t.theme}`}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <b>{t.name}</b>
              <span>{t.sub}</span>
            </button>
          ))}
        </div>
      </div>
      {items.map((t, i) => (
        <div
          key={t.id}
          id={`${base}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${i}`}
          hidden={active !== i}
          className="ppanel"
        >
          <span id={t.id} className="panchor" />
          {t.panel}
          <nav className={`pstep ${t.theme}`} aria-label="More products">
            <div className="wrap">
              {i > 0 ? (
                <button type="button" onClick={() => select(i - 1, true)}>
                  <small>Previous</small>
                  {items[i - 1].name}
                </button>
              ) : (
                <span />
              )}
              <p>
                {i + 1} of {items.length} products
              </p>
              {i < items.length - 1 ? (
                <button type="button" className="r" onClick={() => select(i + 1, true)}>
                  <small>Next</small>
                  {items[i + 1].name}
                </button>
              ) : (
                <span />
              )}
            </div>
          </nav>
        </div>
      ))}
    </div>
  );
}
