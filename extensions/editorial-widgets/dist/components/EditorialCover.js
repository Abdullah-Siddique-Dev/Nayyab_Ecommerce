import { buildImageSrcSet } from '@components/common/Image.js';
import { Editable, WidgetEmptyState, isPageBuilderActive } from '@components/common/page-builder/index.js';
import React, { useEffect, useState } from 'react';
function CtaLink({ cta, primary }) {
    if (!cta || !cta.url || !cta.label)
        return null;
    return (React.createElement("a", { href: cta.url, target: cta.newTab ? '_blank' : undefined, rel: cta.newTab ? 'noopener noreferrer' : undefined, className: primary ? 'ed-cover__btn' : 'ed-cover__link' },
        cta.label,
        primary && React.createElement("span", { "aria-hidden": "true" }, " \u2192")));
}
export default function EditorialCover({ bannerWidget }) {
    var _a, _b, _c, _d;
    const w = bannerWidget || {};
    const [inPb, setInPb] = useState(false);
    useEffect(() => {
        setInPb(isPageBuilderActive());
    }, []);
    if (!w.src && !w.heading) {
        return inPb ? (React.createElement(WidgetEmptyState, { type: "editorial_cover", title: "Editorial cover", hint: "Add a wide photograph and a heading. Bottom-left places the heading left and the text right." })) : null;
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
    return (React.createElement("section", { className: `ed-cover ed-cover--${pos} ed-cover--tint-${tint}${split ? ' ed-cover--split' : ''}`, style: { ['--ed-cover-veil']: String(strength) } },
        w.src ? (React.createElement("picture", { className: "ed-cover__media" },
            w.mobileImage && (React.createElement("source", { media: "(max-width: 767px)", srcSet: buildImageSrcSet(w.mobileImage, mw, '100vw', 80), sizes: "100vw" })),
            React.createElement("img", { className: "ed-cover__img", src: `/images?src=${encodeURIComponent(w.src)}&w=1600&q=80`, srcSet: buildImageSrcSet(w.src, iw, '100vw', 80), sizes: "100vw", width: iw, height: ih, alt: w.alt || '', loading: "eager", decoding: "async", fetchPriority: "high" }))) : (React.createElement("span", { className: "ed-cover__media ed-cover__media--empty" })),
        React.createElement("span", { className: "ed-cover__veil", "aria-hidden": "true" }),
        React.createElement("div", { className: "ed-cover__inner" },
            React.createElement("div", { className: "ed-cover__copy" },
                w.eyebrow && (React.createElement(Editable, { as: "p", fieldPath: "settings.eyebrow", className: "ed-cover__eyebrow" }, w.eyebrow)),
                w.heading && (React.createElement(Editable, { as: "h1", fieldPath: "settings.heading", className: "ed-cover__heading", multiline: true }, w.heading))),
            (w.subText || ((_a = w.cta) === null || _a === void 0 ? void 0 : _a.label) || ((_b = w.cta2) === null || _b === void 0 ? void 0 : _b.label)) && (React.createElement("div", { className: "ed-cover__aside" },
                w.subText && (React.createElement(Editable, { as: "p", fieldPath: "settings.subText", className: "ed-cover__sub", multiline: true }, w.subText)),
                (((_c = w.cta) === null || _c === void 0 ? void 0 : _c.label) || ((_d = w.cta2) === null || _d === void 0 ? void 0 : _d.label)) && (React.createElement("div", { className: "ed-cover__actions" },
                    React.createElement(CtaLink, { cta: w.cta, primary: true }),
                    React.createElement(CtaLink, { cta: w.cta2, primary: false }))))))));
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
