import { buildImageSrcSet } from '@components/common/Image.js';
import { Editable, WidgetEmptyState, isPageBuilderActive } from '@components/common/page-builder/index.js';
import React, { useCallback, useEffect, useRef, useState } from 'react';
const pad = (n)=>String(n).padStart(2, '0');
function SlideImage({ slide, eager }) {
    if (!slide.image) {
        return /*#__PURE__*/ React.createElement("div", {
            className: "ed-hero__img ed-hero__img--empty"
        });
    }
    const w = slide.width && slide.width > 0 ? slide.width : 2400;
    const h = slide.height && slide.height > 0 ? slide.height : 1300;
    const mw = slide.mobileWidth && slide.mobileWidth > 0 ? slide.mobileWidth : 1080;
    return /*#__PURE__*/ React.createElement("picture", {
        className: "ed-hero__picture"
    }, slide.mobileImage && /*#__PURE__*/ React.createElement("source", {
        media: "(max-width: 767px)",
        srcSet: buildImageSrcSet(slide.mobileImage, mw, '100vw', 80),
        sizes: "100vw"
    }), /*#__PURE__*/ React.createElement("img", {
        className: "ed-hero__img",
        src: `/images?src=${encodeURIComponent(slide.image)}&w=1600&q=80`,
        srcSet: buildImageSrcSet(slide.image, w, '100vw', 80),
        sizes: "100vw",
        width: w,
        height: h,
        alt: slide.headline || '',
        loading: eager ? 'eager' : 'lazy',
        decoding: "async",
        fetchPriority: eager ? 'high' : 'auto'
    }));
}
export default function EditorialHero({ slideshowWidget }) {
    const slides = (slideshowWidget?.slides || []).filter((s)=>s && !s.hidden);
    const speed = Math.max(3000, Number(slideshowWidget?.autoplaySpeed) || 7000);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [inPb, setInPb] = useState(false);
    const timer = useRef(null);
    useEffect(()=>{
        setInPb(isPageBuilderActive());
    }, []);
    const autoplay = slideshowWidget?.autoplay !== false && slides.length > 1 && !inPb;
    const go = useCallback((i)=>setActive((i + slides.length) % slides.length), [
        slides.length
    ]);
    useEffect(()=>{
        if (!autoplay || paused) return undefined;
        const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return undefined;
        timer.current = setTimeout(()=>go(active + 1), speed);
        return ()=>{
            if (timer.current) clearTimeout(timer.current);
        };
    }, [
        active,
        autoplay,
        paused,
        speed,
        go
    ]);
    useEffect(()=>{
        const onVis = ()=>setPaused(document.hidden);
        document.addEventListener('visibilitychange', onVis);
        return ()=>document.removeEventListener('visibilitychange', onVis);
    }, []);
    if (!slides.length) {
        return /*#__PURE__*/ React.createElement(WidgetEmptyState, {
            type: "editorial_hero",
            title: "Editorial hero",
            hint: "Add a slide with an image and a headline in settings."
        });
    }
    return /*#__PURE__*/ React.createElement("section", {
        className: `ed-hero${paused ? ' is-paused' : ''}`,
        "aria-roledescription": "carousel",
        "aria-label": "Featured",
        onMouseEnter: ()=>setPaused(true),
        onMouseLeave: ()=>setPaused(false),
        onFocusCapture: ()=>setPaused(true),
        onBlurCapture: ()=>setPaused(false),
        style: {
            ['--ed-hero-speed']: `${speed}ms`
        }
    }, /*#__PURE__*/ React.createElement("div", {
        className: "ed-hero__stage"
    }, slides.map((slide, i)=>{
        const isActive = i === active;
        const dark = slide.overlayTint === 'dark';
        const imageOnlyLink = slide.wholeSlideLink && slide.buttonLink && !slide.buttonText;
        return /*#__PURE__*/ React.createElement("div", {
            key: slide.id || i,
            className: `ed-hero__slide${isActive ? ' is-active' : ''}${dark ? ' is-dark' : ''}`,
            role: "group",
            "aria-roledescription": "slide",
            "aria-label": `${i + 1} of ${slides.length}`,
            "aria-hidden": !isActive
        }, /*#__PURE__*/ React.createElement("div", {
            className: "ed-hero__media"
        }, imageOnlyLink ? /*#__PURE__*/ React.createElement("a", {
            href: slide.buttonLink,
            tabIndex: isActive ? 0 : -1
        }, /*#__PURE__*/ React.createElement(SlideImage, {
            slide: slide,
            eager: i === 0
        })) : /*#__PURE__*/ React.createElement(SlideImage, {
            slide: slide,
            eager: i === 0
        }), /*#__PURE__*/ React.createElement("span", {
            className: "ed-hero__wash",
            "aria-hidden": "true"
        })), /*#__PURE__*/ React.createElement("div", {
            className: "ed-hero__copy page-width"
        }, /*#__PURE__*/ React.createElement("div", {
            className: "ed-hero__copy-inner"
        }, slide.eyebrow && /*#__PURE__*/ React.createElement(Editable, {
            as: "p",
            fieldPath: `settings.slides.${i}.eyebrow`,
            className: "ed-hero__eyebrow"
        }, slide.eyebrow), slide.headline && /*#__PURE__*/ React.createElement(Editable, {
            as: i === 0 ? 'h1' : 'h2',
            fieldPath: `settings.slides.${i}.headline`,
            className: "ed-hero__headline",
            multiline: true
        }, slide.headline), slide.subText && /*#__PURE__*/ React.createElement(Editable, {
            as: "p",
            fieldPath: `settings.slides.${i}.subText`,
            className: "ed-hero__sub",
            multiline: true
        }, slide.subText), (slide.buttonText || slide.button2Text) && /*#__PURE__*/ React.createElement("div", {
            className: "ed-hero__actions"
        }, slide.buttonText && slide.buttonLink && /*#__PURE__*/ React.createElement("a", {
            className: "ed-btn ed-btn--solid",
            href: slide.buttonLink,
            tabIndex: isActive ? 0 : -1
        }, slide.buttonText, /*#__PURE__*/ React.createElement("span", {
            className: "ed-btn__arrow",
            "aria-hidden": "true"
        }, "→")), slide.button2Text && slide.button2Link && /*#__PURE__*/ React.createElement("a", {
            className: "ed-link",
            href: slide.button2Link,
            tabIndex: isActive ? 0 : -1
        }, slide.button2Text)))));
    })), slides.length > 1 && /*#__PURE__*/ React.createElement("div", {
        className: "ed-hero__index page-width"
    }, /*#__PURE__*/ React.createElement("ol", {
        className: "ed-hero__dots"
    }, slides.map((slide, i)=>/*#__PURE__*/ React.createElement("li", {
            key: slide.id || i
        }, /*#__PURE__*/ React.createElement("button", {
            type: "button",
            className: `ed-hero__dot${i === active ? ' is-active' : ''}`,
            "aria-label": `Show slide ${i + 1}`,
            "aria-current": i === active ? 'true' : undefined,
            onClick: ()=>go(i)
        }, /*#__PURE__*/ React.createElement("span", {
            className: "ed-hero__num"
        }, pad(i + 1)), /*#__PURE__*/ React.createElement("span", {
            className: "ed-hero__bar",
            "aria-hidden": "true"
        }, /*#__PURE__*/ React.createElement("span", {
            key: i === active ? `run-${active}` : 'idle',
            className: `ed-hero__fill${autoplay ? ' is-running' : ''}`
        }))))))));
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
