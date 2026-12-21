import { buildImageSrcSet } from '@components/common/Image.js';
import {
  Editable,
  WidgetEmptyState,
  isPageBuilderActive
} from '@components/common/page-builder/index.js';
import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Editorial hero.
 *
 * Content comes from core's slideshow form (eyebrow, headline, sub text, two
 * CTAs, desktop + mobile image per slide), so the merchant edits everything in
 * the page builder. Presentation is ours:
 *
 *   desktop  full-bleed photograph, copy on the left over a soft ivory wash,
 *            numbered slide index bottom-left with a running progress rule.
 *   mobile   photograph on top (mobile image if set), copy on the paper below.
 *
 * Per-slide "Overlay tint: dark" flips the wash and the type to the dark scheme,
 * for photographs whose left side is dark.
 */
interface Slide {
  id: string;
  image?: string | null;
  width?: number | null;
  height?: number | null;
  mobileImage?: string | null;
  mobileWidth?: number | null;
  mobileHeight?: number | null;
  eyebrow?: string | null;
  headline?: string | null;
  subText?: string | null;
  buttonText?: string | null;
  buttonLink?: string | null;
  button2Text?: string | null;
  button2Link?: string | null;
  overlayTint?: string | null;
  wholeSlideLink?: boolean | null;
  hidden?: boolean | null;
}

interface Props {
  slideshowWidget: {
    slides?: Slide[] | null;
    autoplay?: boolean | null;
    autoplaySpeed?: number | null;
  };
}


function SlideImage({
  slide,
  eager,
  priority
}: {
  slide: Slide;
  eager: boolean;
  priority: boolean;
}) {
  if (!slide.image) {
    return <div className="ed-hero__img ed-hero__img--empty" />;
  }
  const w = slide.width && slide.width > 0 ? slide.width : 2400;
  const h = slide.height && slide.height > 0 ? slide.height : 1300;
  const mw = slide.mobileWidth && slide.mobileWidth > 0 ? slide.mobileWidth : 1080;
  return (
    <picture className="ed-hero__picture">
      {slide.mobileImage && (
        <source
          media="(max-width: 767px)"
          srcSet={buildImageSrcSet(slide.mobileImage, mw, '100vw', 80)}
          sizes="100vw"
        />
      )}
      <img
        className="ed-hero__img"
        src={`/images?src=${encodeURIComponent(slide.image)}&w=1600&q=80`}
        srcSet={buildImageSrcSet(slide.image, w, '100vw', 80)}
        sizes="100vw"
        width={w}
        height={h}
        alt={slide.headline || ''}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'low'}
      />
    </picture>
  );
}

export default function EditorialHero({ slideshowWidget }: Props) {
  const slides = (slideshowWidget?.slides || []).filter((s) => s && !s.hidden);
  const speed = Math.max(3000, Number(slideshowWidget?.autoplaySpeed) || 7000);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inPb, setInPb] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchX = useRef<number | null>(null);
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
  const autoplay =
    slideshowWidget?.autoplay !== false && slides.length > 1 && !inPb;

  const go = useCallback(
    (i: number) => setActive((i + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (!autoplay || paused) return undefined;
    timer.current = setTimeout(() => go(active + 1), speed);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, autoplay, paused, speed, go]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (!slides.length) {
    return (
      <WidgetEmptyState
        type="editorial_hero"
        title="Editorial hero"
        hint="Add a slide with an image and a headline in settings."
      />
    );
  }

  return (
    <section
      className={`ed-hero${paused ? ' is-paused' : ''}`}
      aria-roledescription="carousel"
      aria-label="Featured"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        touchX.current = null;
        if (start == null || end == null || slides.length < 2) return;
        if (Math.abs(end - start) > 48) go(active + (end < start ? 1 : -1));
      }}
      style={{ ['--ed-hero-speed' as string]: `${speed}ms` }}
    >
      <div className="ed-hero__stage">
        {slides.map((slide, i) => {
          const isActive = i === active;
          const dark = slide.overlayTint === 'dark';
          const imageOnlyLink =
            slide.wholeSlideLink && slide.buttonLink && !slide.buttonText;
          return (
            <div
              key={slide.id || i}
              className={`ed-hero__slide${isActive ? ' is-active' : ''}${
                dark ? ' is-dark' : ''
              }`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!isActive}
            >
              <div className="ed-hero__media">
                {imageOnlyLink ? (
                  <a href={slide.buttonLink as string} tabIndex={isActive ? 0 : -1}>
                    <SlideImage slide={slide} eager={i === 0 || warm} priority={i === 0} />
                  </a>
                ) : (
                  <SlideImage slide={slide} eager={i === 0 || warm} priority={i === 0} />
                )}
                <span className="ed-hero__wash" aria-hidden="true" />
              </div>

              <div className="ed-hero__copy page-width">
                <div className="ed-hero__copy-inner">
                  {slide.eyebrow && (
                    <Editable
                      as="p"
                      fieldPath={`settings.slides.${i}.eyebrow`}
                      className="ed-hero__eyebrow"
                    >
                      {slide.eyebrow}
                    </Editable>
                  )}
                  {slide.headline && (
                    <Editable
                      as={i === 0 ? 'h1' : 'h2'}
                      fieldPath={`settings.slides.${i}.headline`}
                      className="ed-hero__headline"
                      multiline
                    >
                      {slide.headline}
                    </Editable>
                  )}
                  {slide.subText && (
                    <Editable
                      as="p"
                      fieldPath={`settings.slides.${i}.subText`}
                      className="ed-hero__sub"
                      multiline
                    >
                      {slide.subText}
                    </Editable>
                  )}
                  {(slide.buttonText || slide.button2Text) && (
                    <div className="ed-hero__actions">
                      {slide.buttonText && slide.buttonLink && (
                        <a
                          className="ed-btn ed-btn--solid"
                          href={slide.buttonLink}
                          tabIndex={isActive ? 0 : -1}
                        >
                          {slide.buttonText}
                          <span className="ed-btn__arrow" aria-hidden="true">
                            &rarr;
                          </span>
                        </a>
                      )}
                      {slide.button2Text && slide.button2Link && (
                        <a
                          className="ed-link"
                          href={slide.button2Link}
                          tabIndex={isActive ? 0 : -1}
                        >
                          {slide.button2Text}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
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
