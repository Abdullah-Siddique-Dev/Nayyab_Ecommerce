import { buildImageSrcSet } from '@components/common/Image.js';
import { WidgetEmptyState, isPageBuilderActive } from '@components/common/page-builder/index.js';
import React, { useCallback, useEffect, useRef, useState } from 'react';
const INTERVAL = 10000;
const pad = (n) => String(n).padStart(2, '0');
function splitBody(body) {
    const parts = (body || '')
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
    return [parts[0] || '', parts.slice(1).join('\n\n')];
}
export default function EditorialStory({ bentoGridWidget }) {
    const chapters = ((bentoGridWidget === null || bentoGridWidget === void 0 ? void 0 : bentoGridWidget.tiles) || []).slice(0, 5);
    const count = chapters.length;
    const [active, setActive] = useState(0);
    const [inPb, setInPb] = useState(false);
    const [focusInside, setFocusInside] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [warm, setWarm] = useState(false);
    const touchX = useRef(null);
    useEffect(() => {
        setInPb(isPageBuilderActive());
        const onVis = () => setHidden(document.visibilityState === 'hidden');
        document.addEventListener('visibilitychange', onVis);
        const start = () => setTimeout(() => setWarm(true), 1200);
        let t;
        if (document.readyState === 'complete')
            t = start();
        else
            window.addEventListener('load', () => { t = start(); }, { once: true });
        return () => {
            document.removeEventListener('visibilitychange', onVis);
            if (t)
                clearTimeout(t);
        };
    }, []);
    const wrap = useCallback((i) => ((i % count) + count) % count, [count]);
    const go = useCallback((i) => setActive(wrap(i)), [wrap]);
    /* functional update: rapid clicks each count, even before a re-render */
    const step = useCallback((d) => setActive((a) => wrap(a + d)), [wrap]);
    const paused = inPb || focusInside || hidden || count < 2;
    useEffect(() => {
        if (paused)
            return undefined;
        const t = setTimeout(() => step(1), INTERVAL);
        return () => clearTimeout(t);
    }, [active, paused, step]);
    if (!count) {
        return inPb ? (React.createElement(WidgetEmptyState, { type: "editorial_story", title: "Story timeline", hint: "Add up to five chapters: label (a year or a name), heading, text, photo and link." })) : null;
    }
    const current = chapters[active];
    return (React.createElement("section", { className: `ed-story${paused ? ' is-paused' : ''}`, "aria-roledescription": "carousel", "aria-label": current.eyebrow ? `Our story: ${current.eyebrow}` : 'Our story', style: { ['--ed-story-interval']: `${INTERVAL}ms` }, onFocus: (e) => {
            if (e.target.matches(':focus-visible'))
                setFocusInside(true);
        }, onBlur: (e) => {
            if (!e.currentTarget.contains(e.relatedTarget))
                setFocusInside(false);
        }, onKeyDown: (e) => {
            if (e.key === 'ArrowRight')
                step(1);
            if (e.key === 'ArrowLeft')
                step(-1);
        }, onTouchStart: (e) => {
            touchX.current = e.touches[0].clientX;
        }, onTouchEnd: (e) => {
            if (touchX.current === null)
                return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 48)
                step(dx < 0 ? 1 : -1);
        } },
        React.createElement("div", { className: "ed-story__inner" },
            React.createElement("div", { className: "ed-story__top" },
                React.createElement("p", { className: "ed-story__count" },
                    React.createElement("span", { className: "ed-story__num" }, pad(active + 1)),
                    React.createElement("span", { className: "ed-story__of" },
                        " / ",
                        pad(count)),
                    current.eyebrow && React.createElement("span", { className: "ed-story__label" }, current.eyebrow)),
                React.createElement("span", { className: "ed-story__rule", "aria-hidden": "true" },
                    React.createElement("span", { key: `${active}-${paused}`, className: "ed-story__rule-fill" })),
                count > 1 && (React.createElement("div", { className: "ed-story__arrows" },
                    React.createElement("button", { type: "button", className: "ed-story__arrow", onClick: () => step(-1), "aria-label": "Previous chapter" },
                        React.createElement("span", { "aria-hidden": "true" }, "\u2190")),
                    React.createElement("button", { type: "button", className: "ed-story__arrow", onClick: () => step(1), "aria-label": "Next chapter" },
                        React.createElement("span", { "aria-hidden": "true" }, "\u2192"))))),
            React.createElement("div", { className: "ed-story__stage" }, chapters.map((c, i) => {
                var _a;
                const [intro, rest] = splitBody(c.body);
                const on = i === active;
                const iw = c.imageWidth && c.imageWidth > 0 ? c.imageWidth : 800;
                const ih = c.imageHeight && c.imageHeight > 0 ? c.imageHeight : 1000;
                return (React.createElement("article", { key: c.id || i, className: `ed-story__chapter${on ? ' is-active' : ''}`, "aria-hidden": !on, "aria-roledescription": "slide", "aria-label": `${i + 1} of ${count}` },
                    React.createElement("div", { className: "ed-story__lead" },
                        React.createElement("h2", { className: "ed-story__heading" }, c.heading),
                        intro && React.createElement("p", { className: "ed-story__intro" }, intro)),
                    React.createElement("figure", { className: "ed-story__figure" }, c.image ? (React.createElement("img", { className: "ed-story__img", src: `/images?src=${encodeURIComponent(c.image)}&w=800&q=80`, srcSet: buildImageSrcSet(c.image, iw, '(max-width: 767px) 92vw, 30vw', 80), sizes: "(max-width: 767px) 92vw, 30vw", width: iw, height: ih, alt: c.imageAlt || '', loading: i === 0 || warm ? 'eager' : 'lazy', decoding: "async" })) : (React.createElement("span", { className: "ed-story__img ed-story__img--empty" }))),
                    React.createElement("div", { className: "ed-story__aside" },
                        rest && React.createElement("p", { className: "ed-story__body" }, rest),
                        ((_a = c.link) === null || _a === void 0 ? void 0 : _a.url) && (React.createElement("a", { className: "ed-story__link", href: c.link.url, target: c.link.newTab ? '_blank' : undefined, rel: c.link.newTab ? 'noopener noreferrer' : undefined, tabIndex: on ? undefined : -1 },
                            c.link.label || 'Read more',
                            React.createElement("span", { "aria-hidden": "true" }, " \u2192"))))));
            })),
            count > 1 && (React.createElement("ol", { className: "ed-story__timeline", style: { ['--ed-story-fill']: `${(active / (count - 1)) * 100}%` } }, chapters.map((c, i) => (React.createElement("li", { key: c.id || i, className: `ed-story__stop${i === active ? ' is-active' : ''}${i < active ? ' is-past' : ''}`, style: { ['--ed-stop-x']: `${(i / (count - 1)) * 100}%` } },
                React.createElement("button", { type: "button", className: "ed-story__stop-btn", onClick: () => go(i), "aria-current": i === active ? 'step' : undefined },
                    React.createElement("span", { className: "ed-story__stop-label" }, c.eyebrow || pad(i + 1)),
                    React.createElement("span", { className: "ed-story__dot", "aria-hidden": "true" }))))))))));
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
