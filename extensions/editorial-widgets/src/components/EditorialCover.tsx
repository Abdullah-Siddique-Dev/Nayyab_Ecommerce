import { buildImageSrcSet } from '@components/common/Image.js';
import {
  Editable,
  WidgetEmptyState,
  isPageBuilderActive
} from '@components/common/page-builder/index.js';
import React, { useEffect, useState } from 'react';

/**
 * Editorial cover.
 *
 * Content comes from core's banner form (image, mobile image, eyebrow,
 * heading, sub text, two CTAs, content position, overlay tint and strength),
 * so everything is edited in the page builder. Presentation is ours: a
 * full-bleed photograph at near-viewport height with the copy set over it.
 *
 *   bottom-left   heading on the left, sub text and CTAs in a column on the
 *                 right, both sitting on the bottom edge (editorial cover).
 *   anything else heading, sub text and CTAs stacked at the chosen anchor.
 *
 * Overlay tint: gradient = dark from the bottom up, dark = even dark veil,
 * light = ivory veil with ink type, none = photograph as is. "Overlay
 * opacity" scales the veil.
 */
interface Cta {
  label?: string | null;
  url?: string | null;
  newTab?: boolean | null;
  style?: string | null;
}

interface Props {
  bannerWidget: {
    src?: string | null;
    width?: number | null;
    height?: number | null;
    alt?: string | null;
    eyebrow?: string | null;
    heading?: string | null;
    subText?: string | null;
    contentPosition?: string | null;
    overlayTint?: string | null;
    overlayOpacity?: number | null;
    cta?: Cta | null;
    cta2?: Cta | null;
    mobileImage?: string | null;
    mobileImageWidth?: number | null;
    mobileImageHeight?: number | null;
  };
}

function CtaLink({ cta, primary }: { cta?: Cta | null; primary: boolean }) {
  if (!cta || !cta.url || !cta.label) return null;
  return (
    <a
      href={cta.url}
      target={cta.newTab ? '_blank' : undefined}
      rel={cta.newTab ? 'noopener noreferrer' : undefined}
      className={primary ? 'ed-cover__btn' : 'ed-cover__link'}
    >
      {cta.label}
      {primary && <span aria-hidden="true"> &rarr;</span>}
    </a>
  );
}

export default function EditorialCover({ bannerWidget }: Props) {
  const w = bannerWidget || ({} as Props['bannerWidget']);
  const [inPb, setInPb] = useState(false);

  useEffect(() => {
    setInPb(isPageBuilderActive());
  }, []);

  if (!w.src && !w.heading) {
    return inPb ? (
      <WidgetEmptyState
        type="editorial_cover"
        title="Editorial cover"
        hint="Add a wide photograph and a heading. Bottom-left places the heading left and the text right."
      />
    ) : null;
  }

  const pos = w.contentPosition || 'bl';
  const tint = w.overlayTint || 'gradient';
  const strength = Number.isFinite(Number(w.overlayOpacity))
    ? Math.min(1, Math.max(0, Number(w.overlayOpacity)))
    : 0.5;
  const split = pos === 'bl';
  const iw = w.width && w.width > 0 ? w.width : 2400;
  const ih = w.height && w.height > 0 ? w.height : 1300;
  const mw = w.mobileImageWidth && w.mobileImageWidth > 0 ? w.mobileImageWidth : 1080;

  return (
    <section
      className={`ed-cover ed-cover--${pos} ed-cover--tint-${tint}${split ? ' ed-cover--split' : ''}`}
      style={{ ['--ed-cover-veil' as string]: String(strength) }}
    >
      {w.src ? (
        <picture className="ed-cover__media">
          {w.mobileImage && (
            <source
              media="(max-width: 767px)"
              srcSet={buildImageSrcSet(w.mobileImage, mw, '100vw', 80)}
              sizes="100vw"
            />
          )}
          <img
            className="ed-cover__img"
            src={`/images?src=${encodeURIComponent(w.src)}&w=1600&q=80`}
            srcSet={buildImageSrcSet(w.src, iw, '100vw', 80)}
            sizes="100vw"
            width={iw}
            height={ih}
            alt={w.alt || ''}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      ) : (
        <span className="ed-cover__media ed-cover__media--empty" />
      )}
      <span className="ed-cover__veil" aria-hidden="true" />
      <div className="ed-cover__inner">
        <div className="ed-cover__copy">
          {w.eyebrow && (
            <Editable as="p" fieldPath="settings.eyebrow" className="ed-cover__eyebrow">
              {w.eyebrow}
            </Editable>
          )}
          {w.heading && (
            <Editable as="h1" fieldPath="settings.heading" className="ed-cover__heading" multiline>
              {w.heading}
            </Editable>
          )}
        </div>
        {(w.subText || w.cta?.label || w.cta2?.label) && (
          <div className="ed-cover__aside">
            {w.subText && (
              <Editable as="p" fieldPath="settings.subText" className="ed-cover__sub" multiline>
                {w.subText}
              </Editable>
            )}
            {(w.cta?.label || w.cta2?.label) && (
              <div className="ed-cover__actions">
                <CtaLink cta={w.cta} primary />
                <CtaLink cta={w.cta2} primary={false} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export const query = `
  query Query(
    $src: String
    $alignment: String
    $width: Float
    $height: Float
    $alt: String
    $link: String
    $eyebrow: String
    $heading: String
    $subText: String
    $contentPosition: String
    $overlayTint: String
    $overlayOpacity: Float
    $cta: JSON
    $cta2: JSON
    $mobileImage: String
    $mobileImageWidth: Float
    $mobileImageHeight: Float
  ) {
    bannerWidget(
      src: $src
      alignment: $alignment
      width: $width
      height: $height
      alt: $alt
      link: $link
      eyebrow: $eyebrow
      heading: $heading
      subText: $subText
      contentPosition: $contentPosition
      overlayTint: $overlayTint
      overlayOpacity: $overlayOpacity
      cta: $cta
      cta2: $cta2
      mobileImage: $mobileImage
      mobileImageWidth: $mobileImageWidth
      mobileImageHeight: $mobileImageHeight
    ) {
      src
      width
      height
      alt
      eyebrow
      heading
      subText
      contentPosition
      overlayTint
      overlayOpacity
      cta
      cta2
      mobileImage
      mobileImageWidth
      mobileImageHeight
    }
  }
`;

export const variables = `{
  src: getWidgetSetting("src"),
  alignment: getWidgetSetting("alignment"),
  width: getWidgetSetting("width"),
  height: getWidgetSetting("height"),
  alt: getWidgetSetting("alt"),
  link: getWidgetSetting("link"),
  eyebrow: getWidgetSetting("eyebrow"),
  heading: getWidgetSetting("heading"),
  subText: getWidgetSetting("subText"),
  contentPosition: getWidgetSetting("contentPosition", "bl"),
  overlayTint: getWidgetSetting("overlayTint", "gradient"),
  overlayOpacity: getWidgetSetting("overlayOpacity", 0.5),
  cta: getWidgetSetting("cta"),
  cta2: getWidgetSetting("cta2"),
  mobileImage: getWidgetSetting("mobileImage"),
  mobileImageWidth: getWidgetSetting("mobileImageWidth"),
  mobileImageHeight: getWidgetSetting("mobileImageHeight")
}`;
