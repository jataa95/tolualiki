"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { INTRO_KEY } from "@/content/site";

const MIN_MS = 2000;
const MAX_MS = 4500;
/** Ground colours from the paintings: The Victor, Arrival, The Navigator, Summer Memoirs, Dreams. */
const COLOURS = ["#E3261C", "#E1579B", "#4DB2D5", "#3CC43F", "#DE9A22"];

type Phase = "loading" | "complete" | "cover" | "reveal" | "done";

/**
 * Opening-night intro. The eye mark draws itself while the line
 * "Big colour for quiet moments." rises word by word, the word "colour"
 * cycling through the paintings' grounds. At 100 the eyes open, bands of
 * those colours sweep up over the screen, then lift away to reveal the page.
 *
 * An inline script in <head> adds `html.preloading` (once per session, never for
 * reduced motion), so without JS nothing ever hides the page.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const loaded = useRef(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("preloading")) {
      const t = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t);
    }
    const onLoad = () => (loaded.current = true);
    if (document.readyState === "complete") loaded.current = true;
    else window.addEventListener("load", onLoad, { once: true });

    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();
    let raf = 0;
    let shown = 0;
    const step = (now: number) => {
      const t = now - start;
      const ready = (loaded.current && t > MIN_MS) || t > MAX_MS;
      const target = ready ? 1 : Math.min(0.9, (t / MIN_MS) * 0.9);
      shown += (target - shown) * (ready ? 0.12 : 0.06);
      if (ready && shown > 0.996) shown = 1;
      setProgress(shown);
      if (shown < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      setPhase("complete");
      timers.push(setTimeout(() => setPhase("cover"), 700));
      timers.push(
        setTimeout(() => {
          setPhase("reveal");
          html.classList.remove("preloading");
          try {
            sessionStorage.setItem(INTRO_KEY, "1");
          } catch {}
        }, 1350),
      );
      timers.push(setTimeout(() => setPhase("done"), 2350));
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "done") return null;

  const pct = Math.round(progress * 100);
  const colour = COLOURS[Math.min(COLOURS.length - 1, Math.floor(progress * COLOURS.length))];

  return (
    <div className={`preloader is-${phase}`} aria-hidden="true" style={{ "--p": progress, "--c": colour } as CSSProperties}>
      <div className="preloader__stage">
        <div className="preloader__top">
          <span>Now opening</span>
          <span>The Art Studio · Lagos</span>
        </div>

        <div className="preloader__center">
          <svg className="preloader__mark" viewBox="0 0 200 200">
            <circle className="preloader__disc" cx="100" cy="100" r="96" />
            <circle className="preloader__ring" cx="100" cy="100" r="96" pathLength={1} />
            {[60, 140].map((cx) => (
              <g key={cx} className="preloader__eye">
                <ellipse className="preloader__white" cx={cx} cy="104" rx="33" ry="24" />
                {/* pupils sit low and to the side: the sidelong glance of the paintings */}
                <circle className="preloader__pupil" cx={cx + 9} cy="110" r="13" />
                <path className="preloader__lid" d={`M${cx - 33} 104 a33 24 0 0 1 66 0 z`} />
                <path className="preloader__line" d={`M${cx - 33} 104 a33 24 0 0 1 66 0 a33 24 0 0 1 -66 0`} pathLength={1} />
              </g>
            ))}
          </svg>

          <p className="preloader__message">
            <span className="w" style={{ "--w": 0 } as CSSProperties}>
              <span>Big</span>
            </span>{" "}
            <span className="w" style={{ "--w": 1 } as CSSProperties}>
              <span className="preloader__colour">colour</span>
            </span>
            <br />
            <em>
              <span className="w" style={{ "--w": 2 } as CSSProperties}>
                <span>for</span>
              </span>{" "}
              <span className="w" style={{ "--w": 3 } as CSSProperties}>
                <span>quiet</span>
              </span>{" "}
              <span className="w" style={{ "--w": 4 } as CSSProperties}>
                <span>moments.</span>
              </span>
            </em>
          </p>
        </div>

        <div className="preloader__foot">
          <span className="preloader__brand">
            Tolu Aliki <small>Painter &amp; Sculptor</small>
          </span>
          <span className="preloader__bar">
            {COLOURS.map((c, i) => (
              <i key={c} style={{ "--i": i, background: c } as CSSProperties} />
            ))}
          </span>
          <span className="preloader__count">{String(pct).padStart(3, "0")}</span>
        </div>
      </div>

      <div className="preloader__sweep">
        {COLOURS.map((c, i) => (
          <i key={c} style={{ "--i": i, background: c } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
