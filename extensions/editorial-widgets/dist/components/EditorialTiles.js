import { buildImageSrcSet } from '@components/common/Image.js';
import { WidgetEmptyState, isPageBuilderActive } from '@components/common/page-builder/index.js';
import React, { useEffect, useState } from 'react';
export default function EditorialTiles({ bentoGridWidget }) {
    const tiles = (bentoGridWidget?.tiles || []).slice(0, 4);
    const height = Math.min(640, Math.max(240, Number(bentoGridWidget?.minHeight) || 520));
    const [inPb, setInPb] = useState(false);
    useEffect(()=>{
        setInPb(isPageBuilderActive());
    }, []);
    if (!tiles.length) {
        return inPb ? /*#__PURE__*/ React.createElement(WidgetEmptyState, {
            type: "editorial_tiles",
            title: "Editorial tiles",
            hint: "Add two to four tiles, each with an image, a heading and a link."
        }) : null;
    }
    return /*#__PURE__*/ React.createElement("section", {
        className: `ed-tiles ed-tiles--${tiles.length} ed-tiles--gap-${bentoGridWidget?.gap || 'sm'}`,
        style: {
            ['--ed-tile-h']: `${height}px`
        }
    }, tiles.map((tile)=>{
        const w = tile.imageWidth && tile.imageWidth > 0 ? tile.imageWidth : 1000;
        const h = tile.imageHeight && tile.imageHeight > 0 ? tile.imageHeight : 1250;
        const dark = tile.textColor === 'dark';
        return /*#__PURE__*/ React.createElement("a", {
            key: tile.id,
            href: tile.link.url,
            target: tile.link.newTab ? '_blank' : undefined,
            rel: tile.link.newTab ? 'noopener noreferrer' : undefined,
            className: `ed-tile${dark ? ' is-dark' : ''}`
        }, tile.image ? /*#__PURE__*/ React.createElement("img", {
            className: "ed-tile__img",
            src: `/images?src=${encodeURIComponent(tile.image)}&w=900&q=80`,
            srcSet: buildImageSrcSet(tile.image, w, '(max-width: 768px) 85vw, 33vw', 80),
            sizes: "(max-width: 768px) 85vw, 33vw",
            width: w,
            height: h,
            alt: tile.imageAlt || '',
            loading: "lazy",
            decoding: "async"
        }) : /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__img ed-tile__img--empty"
        }), /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__shade",
            "aria-hidden": "true"
        }), /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__caption"
        }, tile.eyebrow && /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__eyebrow"
        }, tile.eyebrow), /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__heading"
        }, tile.heading), /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__rule",
            "aria-hidden": "true"
        }), tile.body && /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__body"
        }, tile.body), /*#__PURE__*/ React.createElement("span", {
            className: "ed-tile__cta"
        }, tile.link.label || 'Explore', /*#__PURE__*/ React.createElement("span", {
            "aria-hidden": "true"
        }, " →"))));
    }));
}
export const query = `
  query Query($tiles: JSON, $gap: String, $minHeight: Float) {
    bentoGridWidget(tiles: $tiles, gap: $gap, minHeight: $minHeight) {
      tiles
      gap
      minHeight
    }
  }
`;
export const variables = `{
  tiles: getWidgetSetting("tiles", []),
  gap: getWidgetSetting("gap", "sm"),
  minHeight: getWidgetSetting("minHeight", 520)
}`;
