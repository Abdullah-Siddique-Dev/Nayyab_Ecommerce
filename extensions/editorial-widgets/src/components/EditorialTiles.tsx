import { buildImageSrcSet } from '@components/common/Image.js';
import {
  WidgetEmptyState,
  isPageBuilderActive
} from '@components/common/page-builder/index.js';
import React, { useEffect, useState } from 'react';

/**
 * Editorial tiles.
 *
 * Content comes from core's bento-grid form: per tile an image, eyebrow,
 * heading, body and link. Rendered as edge-to-edge photographic panels, the
 * caption set small and tracked in the upper-left, a hairline, and a quiet
 * link. Two tiles -> halves, three -> thirds, four -> quarters on desktop; a
 * horizontal snap-scroller on phones.
 *
 * Core's resolver drops tiles with no heading or no link, so every panel here
 * leads somewhere.
 */
interface Tile {
  id: string;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  eyebrow?: string | null;
  heading: string;
  body?: string | null;
  link: { label?: string; url: string; newTab?: boolean };
  textColor?: 'light' | 'dark' | null;
}

interface Props {
  bentoGridWidget: {
    tiles?: Tile[] | null;
    gap?: string | null;
    minHeight?: number | null;
  };
}

export default function EditorialTiles({ bentoGridWidget }: Props) {
  const tiles = (bentoGridWidget?.tiles || []).slice(0, 4);
  const height = Math.min(640, Math.max(240, Number(bentoGridWidget?.minHeight) || 520));
  const [inPb, setInPb] = useState(false);

  useEffect(() => {
    setInPb(isPageBuilderActive());
  }, []);

  if (!tiles.length) {
    return inPb ? (
      <WidgetEmptyState
        type="editorial_tiles"
        title="Editorial tiles"
        hint="Add two to four tiles, each with an image, a heading and a link."
      />
    ) : null;
  }

  return (
    <section
      className={`ed-tiles ed-tiles--${tiles.length} ed-tiles--gap-${bentoGridWidget?.gap || 'sm'}`}
      style={{ ['--ed-tile-h' as string]: `${height}px` }}
    >
      {tiles.map((tile) => {
        const w = tile.imageWidth && tile.imageWidth > 0 ? tile.imageWidth : 1000;
        const h = tile.imageHeight && tile.imageHeight > 0 ? tile.imageHeight : 1250;
        const dark = tile.textColor === 'dark';
        return (
          <a
            key={tile.id}
            href={tile.link.url}
            target={tile.link.newTab ? '_blank' : undefined}
            rel={tile.link.newTab ? 'noopener noreferrer' : undefined}
            className={`ed-tile${dark ? ' is-dark' : ''}`}
          >
            {tile.image ? (
              <img
                className="ed-tile__img"
                src={`/images?src=${encodeURIComponent(tile.image)}&w=900&q=80`}
                srcSet={buildImageSrcSet(tile.image, w, '(max-width: 768px) 85vw, 33vw', 80)}
                sizes="(max-width: 768px) 85vw, 33vw"
                width={w}
                height={h}
                alt={tile.imageAlt || ''}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span className="ed-tile__img ed-tile__img--empty" />
            )}
            <span className="ed-tile__shade" aria-hidden="true" />
            <span className="ed-tile__caption">
              {tile.eyebrow && <span className="ed-tile__eyebrow">{tile.eyebrow}</span>}
              <span className="ed-tile__heading">{tile.heading}</span>
              <span className="ed-tile__rule" aria-hidden="true" />
              {tile.body && <span className="ed-tile__body">{tile.body}</span>}
              <span className="ed-tile__cta">
                {tile.link.label || 'Explore'}
                <span aria-hidden="true"> &rarr;</span>
              </span>
            </span>
          </a>
        );
      })}
    </section>
  );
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
