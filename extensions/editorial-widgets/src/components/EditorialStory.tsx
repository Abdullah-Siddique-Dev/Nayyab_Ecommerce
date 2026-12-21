import { buildImageSrcSet } from '@components/common/Image.js';
import {
  WidgetEmptyState,
  isPageBuilderActive
} from '@components/common/page-builder/index.js';
import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Story timeline.
 *
 * Content comes from core's bento-grid form, one tile per chapter (max 5):
 *
 *   eyebrow   the stop's label on the timeline: a year ("2019") or a chapter
 *             ("The cloth")
 *   heading   the chapter headline
 *   body      text; a blank line splits it, first paragraph under the
 *             headline, the rest in the right-hand column
 *   image     the chapter photograph (portrait reads best)
 *   link      required by core's resolver; shown as a quiet link at the end
 *
 * Chapters advance on their own (no pause on hover, so it never looks stuck
 * under a resting pointer); it holds while keyboard focus is inside, while
 * the tab is hidden and in the page builder. Arrows, the timeline stops,
 * swipe and the arrow keys move it by hand.
 */
interface Chapter {
  id: string;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  eyebrow?: string | null;
  heading: string;
  body?: string | null;
  link?: { label?: string | null; url: string; newTab?: boolean | null } | null;
}

interface Props {
  bentoGridWidget: {
    tiles?: Chapter[] | null;
  };
}

const INTERVAL = 10000;
const pad = (n: number) => String(n).padStart(2, '0');

function splitBody(body?: string | null): [string, string] {
  const parts = (body || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return [parts[0] || '', parts.slice(1).join('\n\n')];
}

export default function EditorialStory({ bentoGridWidget }: Props) {
  const chapters = (bentoGridWidget?.tiles || []).slice(0, 5);
  const count = chapters.length;
  const [active, setActive] = useState(0);
  const [inPb, setInPb] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [warm, setWarm] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setInPb(isPageBuilderActive());
    const onVis = () => setHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVis);
    const start = () => setTimeout(() => setWarm(true), 1200);
    let t: ReturnType<typeof setTimeout> | undefined;
    if (document.readyState === 'complete') t = start();
    else window.addEventListener('load', () => { t = start(); }, { once: true });
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      if (t) clearTimeout(t);
    };
  }, []);

  const wrap = useCallback((i: number) => ((i % count) + count) % count, [count]);
  const go = useCallback((i: number) => setActive(wrap(i)), [wrap]);
  /* functional update: rapid clicks each count, even before a re-render */
  const step = useCallback((d: number) => setActive((a) => wrap(a + d)), [wrap]);

  const paused = inPb || focusInside || hidden || count < 2;

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => step(1), INTERVAL);
    return () => clearTimeout(t);
  }, [active, paused, step]);

  if (!count) {
    return inPb ? (
      <WidgetEmptyState
        type="editorial_story"
        title="Story timeline"
        hint="Add up to five chapters: label (a year or a name), heading, text, photo and link."
      />
    ) : null;
  }

  const current = chapters[active];

  return (
    <section
      className={`ed-story${paused ? ' is-paused' : ''}`}
      aria-roledescription="carousel"
      aria-label={current.eyebrow ? `Our story: ${current.eyebrow}` : 'Our story'}
      style={{ ['--ed-story-interval' as string]: `${INTERVAL}ms` }}
      onFocus={(e) => {
        if ((e.target as HTMLElement).matches(':focus-visible')) setFocusInside(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusInside(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="ed-story__inner">
        <div className="ed-story__top">
          <p className="ed-story__count">
            <span className="ed-story__num">{pad(active + 1)}</span>
            <span className="ed-story__of"> / {pad(count)}</span>
            {current.eyebrow && <span className="ed-story__label">{current.eyebrow}</span>}
          </p>
          <span className="ed-story__rule" aria-hidden="true">
            <span key={`${active}-${paused}`} className="ed-story__rule-fill" />
          </span>
          {count > 1 && (
            <div className="ed-story__arrows">
              <button type="button" className="ed-story__arrow" onClick={() => step(-1)} aria-label="Previous chapter">
                <span aria-hidden="true">&larr;</span>
              </button>
              <button type="button" className="ed-story__arrow" onClick={() => step(1)} aria-label="Next chapter">
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          )}
        </div>

        <div className="ed-story__stage">
          {chapters.map((c, i) => {
            const [intro, rest] = splitBody(c.body);
            const on = i === active;
            const iw = c.imageWidth && c.imageWidth > 0 ? c.imageWidth : 800;
            const ih = c.imageHeight && c.imageHeight > 0 ? c.imageHeight : 1000;
            return (
              <article
                key={c.id || i}
                className={`ed-story__chapter${on ? ' is-active' : ''}`}
                aria-hidden={!on}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
              >
                <div className="ed-story__lead">
                  <h2 className="ed-story__heading">{c.heading}</h2>
                  {intro && <p className="ed-story__intro">{intro}</p>}
                </div>
                <figure className="ed-story__figure">
                  {c.image ? (
                    <img
                      className="ed-story__img"
                      src={`/images?src=${encodeURIComponent(c.image)}&w=800&q=80`}
                      srcSet={buildImageSrcSet(c.image, iw, '(max-width: 767px) 92vw, 30vw', 80)}
                      sizes="(max-width: 767px) 92vw, 30vw"
                      width={iw}
                      height={ih}
                      alt={c.imageAlt || ''}
                      loading={i === 0 || warm ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  ) : (
                    <span className="ed-story__img ed-story__img--empty" />
                  )}
                </figure>
                <div className="ed-story__aside">
                  {rest && <p className="ed-story__body">{rest}</p>}
                  {c.link?.url && (
                    <a
                      className="ed-story__link"
                      href={c.link.url}
                      target={c.link.newTab ? '_blank' : undefined}
                      rel={c.link.newTab ? 'noopener noreferrer' : undefined}
                      tabIndex={on ? undefined : -1}
                    >
                      {c.link.label || 'Read more'}
                      <span aria-hidden="true"> &rarr;</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {count > 1 && (
          <ol
            className="ed-story__timeline"
            style={{ ['--ed-story-fill' as string]: `${(active / (count - 1)) * 100}%` }}
          >
            {chapters.map((c, i) => (
              <li
                key={c.id || i}
                className={`ed-story__stop${i === active ? ' is-active' : ''}${i < active ? ' is-past' : ''}`}
                style={{ ['--ed-stop-x' as string]: `${(i / (count - 1)) * 100}%` }}
              >
                <button
                  type="button"
                  className="ed-story__stop-btn"
                  onClick={() => go(i)}
                  aria-current={i === active ? 'step' : undefined}
                >
                  <span className="ed-story__stop-label">{c.eyebrow || pad(i + 1)}</span>
                  <span className="ed-story__dot" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export const query = `
  query Query($tiles: JSON, $gap: String, $minHeight: Float) {
    bentoGridWidget(tiles: $tiles, gap: $gap, minHeight: $minHeight) {
      tiles
    }
  }
`;

export const variables = `{
  tiles: getWidgetSetting("tiles", []),
  gap: getWidgetSetting("gap", "md"),
  minHeight: getWidgetSetting("minHeight", 360)
}`;
