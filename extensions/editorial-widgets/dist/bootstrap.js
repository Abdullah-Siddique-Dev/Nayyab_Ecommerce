import path from 'path';
import { CONSTANTS } from '@evershop/evershop/lib/helpers';
import { registerWidget } from '@evershop/evershop/lib/widget';
/**
 * Editorial widgets.
 *
 * Each widget pairs a NEW storefront component (this extension) with an
 * EXISTING core admin form and GraphQL resolver. The merchant edits content
 * with forms EverShop already maintains; only the presentation is ours.
 *
 *   editorial_hero          slideshow form + slideshowWidget resolver
 *   editorial_product_tabs  collection-stack form + collectionStackWidget resolver
 *   editorial_tiles         bento-grid form + bentoGridWidget resolver
 *   editorial_cover         banner form + bannerWidget resolver
 *   editorial_story         bento-grid form + bentoGridWidget resolver
 *
 * Paths point at dist/ at runtime: EverShop always loads dist/bootstrap.js.
 */
const here = (file) => path.resolve(import.meta.dirname, 'components', file);
const core = (file) => path.resolve(CONSTANTS.MODULESPATH, file);
export default function bootstrap() {
    registerWidget({
        type: 'editorial_hero',
        name: 'Editorial hero',
        description: 'Full-bleed hero with serif headline, numbered slides and one strong call to action.',
        category: 'marketing',
        icon: 'Images',
        settingComponent: core('cms/components/SlideshowSetting.js'),
        component: here('EditorialHero.js'),
        previewComponent: here('EditorialHeroPreview.js'),
        enabled: true,
        defaultSettings: {
            autoplay: true,
            autoplaySpeed: 7000,
            slides: []
        },
        schema: {
            type: 'object',
            additionalProperties: true,
            properties: {
                autoplay: { type: ['boolean', 'null'] },
                autoplaySpeed: { type: 'integer' },
                slides: { type: 'array', items: { type: 'object' } }
            }
        },
        graphql: {
            typeDefs: `
        type EditorialHeroSettings {
          autoplay: Boolean
          autoplaySpeed: Int
          slides: JSON
        }
      `,
            settingsType: 'EditorialHeroSettings'
        }
    });
    registerWidget({
        type: 'editorial_product_tabs',
        name: 'Product tabs',
        description: 'Up to three collections behind tabs, one product grid, one "view collection" button.',
        category: 'products',
        icon: 'LayoutGrid',
        settingComponent: core('catalog/components/CollectionStackSetting.js'),
        component: here('ProductTabs.js'),
        previewComponent: here('ProductTabsPreview.js'),
        enabled: true,
        defaultSettings: {
            collections: [],
            productCount: 4,
            countPerRow: 4,
            divider: false
        },
        schema: {
            type: 'object',
            additionalProperties: true,
            properties: {
                collections: { type: 'array', items: { type: 'object' } },
                productCount: { type: 'integer', minimum: 1, maximum: 12 },
                countPerRow: { type: 'integer', enum: [2, 3, 4, 5, 6] },
                divider: { type: 'boolean' }
            }
        },
        graphql: {
            typeDefs: `
        type EditorialProductTabsSettings {
          collections: JSON
          productCount: Int
          countPerRow: Int
          divider: Boolean
        }
      `,
            settingsType: 'EditorialProductTabsSettings'
        }
    });
    registerWidget({
        type: 'editorial_tiles',
        name: 'Editorial tiles',
        description: 'Edge-to-edge photographic panels with a caption and a quiet link on each.',
        category: 'marketing',
        icon: 'Columns',
        settingComponent: core('cms/components/BentoGridSetting.js'),
        component: here('EditorialTiles.js'),
        previewComponent: here('EditorialTilesPreview.js'),
        enabled: true,
        defaultSettings: {
            tiles: [],
            gap: 'sm',
            minHeight: 520
        },
        schema: {
            type: 'object',
            additionalProperties: true,
            properties: {
                tiles: { type: 'array', items: { type: 'object' } },
                gap: { type: 'string', enum: ['sm', 'md', 'lg'] },
                minHeight: { type: 'integer', minimum: 240, maximum: 640 }
            }
        },
        graphql: {
            typeDefs: `
        type EditorialTilesSettings {
          tiles: JSON
          gap: String
          minHeight: Int
        }
      `,
            settingsType: 'EditorialTilesSettings'
        }
    });
    registerWidget({
        type: 'editorial_cover',
        name: 'Editorial cover',
        description: 'Full-bleed photograph with a large serif heading and text set over it.',
        category: 'marketing',
        icon: 'Image',
        settingComponent: core('cms/components/BannerSetting.js'),
        component: here('EditorialCover.js'),
        previewComponent: here('EditorialCoverPreview.js'),
        enabled: true,
        defaultSettings: {
            contentPosition: 'bl',
            overlayTint: 'gradient',
            overlayOpacity: 0.5
        },
        schema: {
            type: 'object',
            additionalProperties: true,
            properties: {
                src: { type: ['string', 'null'] },
                mobileImage: { type: ['string', 'null'] },
                eyebrow: { type: ['string', 'null'] },
                heading: { type: ['string', 'null'] },
                subText: { type: ['string', 'null'] },
                contentPosition: { type: 'string' },
                overlayTint: { type: 'string' },
                overlayOpacity: { type: 'number', minimum: 0, maximum: 1 }
            }
        },
        graphql: {
            typeDefs: `
        type EditorialCoverSettings {
          src: String
          mobileImage: String
          eyebrow: String
          heading: String
          subText: String
          contentPosition: String
          overlayTint: String
          overlayOpacity: Float
          cta: JSON
          cta2: JSON
        }
      `,
            settingsType: 'EditorialCoverSettings'
        }
    });
    registerWidget({
        type: 'editorial_story',
        name: 'Story timeline',
        description: 'Up to five chapters (a year or a name each) that advance on their own along a timeline.',
        category: 'marketing',
        icon: 'BookOpen',
        settingComponent: core('cms/components/BentoGridSetting.js'),
        component: here('EditorialStory.js'),
        previewComponent: here('EditorialStoryPreview.js'),
        enabled: true,
        defaultSettings: {
            tiles: [],
            gap: 'md',
            minHeight: 360
        },
        schema: {
            type: 'object',
            additionalProperties: true,
            properties: {
                tiles: { type: 'array', items: { type: 'object' } },
                gap: { type: 'string', enum: ['sm', 'md', 'lg'] },
                minHeight: { type: 'integer', minimum: 240, maximum: 640 }
            }
        },
        graphql: {
            typeDefs: `
        type EditorialStorySettings {
          tiles: JSON
          gap: String
          minHeight: Int
        }
      `,
            settingsType: 'EditorialStorySettings'
        }
    });
}
