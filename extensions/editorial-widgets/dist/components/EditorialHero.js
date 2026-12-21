import { buildImageSrcSet } from '@components/common/Image.js';
import { Editable, WidgetEmptyState, isPageBuilderActive } from '@components/common/page-builder/index.js';
import React, { useCallback, useEffect, useRef, useState } from 'react';
function SlideImage({ slide, eager, priority }) {
    if (!slide.image) {
        return React.createElement("div", { className: "ed-hero__img ed-hero__img--empty" });
    }
    const w = slide.width && slide.width > 0 ? slide.width : 2400;
    const h = slide.height && slide.height > 0 ? slide.height : 1300;
    const mw = slide.mobileWidth && slide.mobileWidth > 0 ? slide.mobileWidth : 1080;
    return (React.createElement("picture", { className: "ed-hero__picture" },
        slide.mobileImage && (React.createElement("source", { media: "(max-width: 767px)", srcSet: buildImageSrcSet(slide.mobileImage, mw, '100vw', 80), sizes: "100vw" })),
        React.createElement("img", { className: "ed-hero__img", src: `/images?src=${encodeURIComponent(slide.image)}&w=1600&q=80`, srcSet: buildImageSrcSet(slide.image, w, '100vw', 80), sizes: "100vw", width: w, height: h, alt: slide.headline || '', loading: eager ? 'eager' : 'lazy', decoding: "async", fetchPriority: priority ? 'high' : 'low' })));
}
export default function EditorialHero({ slideshowWidget }) {
    const slides = ((slideshowWidget === null || slideshowWidget === void 0 ? void 0 : slideshowWidget.slides) || []).filter((s) => s && !s.hidden);
    const speed = Math.max(3000, Number(slideshowWidget === null || slideshowWidget === void 0 ? void 0 : slideshowWidget.autoplaySpeed) || 7000);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [inPb, setInPb] = useState(false);
    const timer = useRef(null);
    const touchX = useRef(null);
    /* Hidden slides are lazy at first; once the page has loaded they are
     * switched to eager so each photo is ready before its slide fades in. */
    const [warm, setWarm] = useState(false);
    useEffect(() => {
        setInPb(isPageBuilderActive());
        const start = () => setTimeout(() => setWarm(true), 800);
        if (document.readyState === 'complete') {
            const t = start();
            return () => clearTimeout(t);
        }
        window.addEventListener('load', start, { once: true });
        return () => window.removeEventListener('load', start);
    }, []);
    /* Slides advance on their own; there is no visible index. Autoplay stops
     * only in the page builder, while keyboard focus is inside the hero, and
     * while the tab is hidden. It does NOT stop on mouse hover: a resting
     * pointer over a full-width hero would otherwise freeze it. Reduced-motion
     * users still get the slide change, as a plain fade with no zoom (CSS). */
    const autoplay = (slideshowWidget === null || slideshowWidget === void 0 ? void 0 : slideshowWidget.autoplay) !== false && slides.length > 1 && !inPb;
    const go = useCallback((i) => setActive((i + slides.length) % slides.length), [slides.length]);
    useEffect(() => {
        if (!autoplay || paused)
            return undefined;
        timer.current = setTimeout(() => go(active + 1), speed);
        return () => {
            if (timer.current)
                clearTimeout(timer.current);
        };
    }, [active, autoplay, paused, speed, go]);
    useEffect(() => {
        const onVis = () => setPaused(document.hidden);
        document.addEventListener('visibilitychange', onVis);
        return () => document.removeEventListener('visibilitychange', onVis);
    }, []);
    if (!slides.length) {
        return (React.createElement(WidgetEmptyState, { type: "editorial_hero", title: "Editorial hero", hint: "Add a slide with an image and a headline in settings." }));
    }
    return (React.createElement("section", { className: `ed-hero${paused ? ' is-paused' : ''}`, "aria-roledescription": "carousel", "aria-label": "Featured", onFocusCapture: () => setPaused(true), onBlurCapture: () => setPaused(false), onTouchStart: (e) => {
            var _a;
            var _b;
            touchX.current = (_b = (_a = e.touches[0]) === null || _a === void 0 ? void 0 : _a.clientX) !== null && _b !== void 0 ? _b : null;
        }, onTouchEnd: (e) => {
            var _a;
            const start = touchX.current;
            const end = (_a = e.changedTouches[0]) === null || _a === void 0 ? void 0 : _a.clientX;
            touchX.current = null;
            if (start == null || end == null || slides.length < 2)
                return;
            if (Math.abs(end - start) > 48)
                go(active + (end < start ? 1 : -1));
        }, style: { ['--ed-hero-speed']: `${speed}ms` } },
        React.createElement("div", { className: "ed-hero__stage" }, slides.map((slide, i) => {
            const isActive = i === active;
            const dark = slide.overlayTint === 'dark';
            const imageOnlyLink = slide.wholeSlideLink && slide.buttonLink && !slide.buttonText;
            return (React.createElement("div", { key: slide.id || i, className: `ed-hero__slide${isActive ? ' is-active' : ''}${dark ? ' is-dark' : ''}`, role: "group", "aria-roledescription": "slide", "aria-label": `${i + 1} of ${slides.length}`, "aria-hidden": !isActive },
                React.createElement("div", { className: "ed-hero__media" },
                    imageOnlyLink ? (React.createElement("a", { href: slide.buttonLink, tabIndex: isActive ? 0 : -1 },
                        React.createElement(SlideImage, { slide: slide, eager: i === 0 || warm, priority: i === 0 }))) : (React.createElement(SlideImage, { slide: slide, eager: i === 0 || warm, priority: i === 0 })),
                    React.createElement("span", { className: "ed-hero__wash", "aria-hidden": "true" })),
                React.createElement("div", { className: "ed-hero__copy page-width" },
                    React.createElement("div", { className: "ed-hero__copy-inner" },
                        slide.eyebrow && (React.createElement(Editable, { as: "p", fieldPath: `settings.slides.${i}.eyebrow`, className: "ed-hero__eyebrow" }, slide.eyebrow)),
                        slide.headline && (React.createElement(Editable, { as: i === 0 ? 'h1' : 'h2', fieldPath: `settings.slides.${i}.headline`, className: "ed-hero__headline", multiline: true }, slide.headline)),
                        slide.subText && (React.createElement(Editable, { as: "p", fieldPath: `settings.slides.${i}.subText`, className: "ed-hero__sub", multiline: true }, slide.subText)),
                        (slide.buttonText || slide.button2Text) && (React.createElement("div", { className: "ed-hero__actions" },
                            slide.buttonText && slide.buttonLink && (React.createElement("a", { className: "ed-btn ed-btn--solid", href: slide.buttonLink, tabIndex: isActive ? 0 : -1 },
                                slide.buttonText,
                                React.createElement("span", { className: "ed-btn__arrow", "aria-hidden": "true" }, "\u2192"))),
                            slide.button2Text && slide.button2Link && (React.createElement("a", { className: "ed-link", href: slide.button2Link, tabIndex: isActive ? 0 : -1 }, slide.button2Text))))))));
        }))));
}
export const query = `
  query Query($slides: [SlideInput], $autoplay: Boolean, $autoplaySpeed: Int) {
    slideshowWidget(slides: $slides, autoplay: $autoplay, autoplaySpeed: $autoplaySpeed) {
      slides {
        id
        image
        width
        height
        mobileImage
        mobileWidth
        mobileHeight
        eyebrow
        headline
        subText
        buttonText
        buttonLink
        button2Text
        button2Link
        overlayTint
        wholeSlideLink
        hidden
      }
      autoplay
      autoplaySpeed
    }
  }
`;
export const variables = `{
  slides: getWidgetSetting("slides"),
  autoplay: getWidgetSetting("autoplay"),
  autoplaySpeed: getWidgetSetting("autoplaySpeed")
}`;
