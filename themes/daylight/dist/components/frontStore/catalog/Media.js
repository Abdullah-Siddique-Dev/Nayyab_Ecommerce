var _a;
import { Image } from '@components/common/Image.js';
import { ProductNoThumbnail } from '@components/common/ProductNoThumbnail.js';
import { useCatalogImageDimensions } from '@components/common/useCatalogImageDimensions.js';
import { useProduct } from '@components/frontStore/catalog/ProductContext.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { deriveProductImageSize } from '@evershop/evershop/lib/util/deriveProductImageSize';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
/**
 * Imara product gallery (overrides core components/frontStore/catalog/Media).
 *
 * The page slider is core's (react-slick, thumbnails below). The fullscreen
 * view is Imara's own: a light stone ground instead of core's black, the
 * photo at its full upload resolution and near-lossless quality, and zoom: click the photo or the magnifier to enlarge 2.5x; the
 * zoomed photo follows the pointer (or a finger drag). Arrows, dots, swipe,
 * and keys (Esc, ←/→, +/−). Styles: global.scss "Product gallery".
 */
const SliderComponent = (_a = Slider.default) !== null && _a !== void 0 ? _a : Slider;
const ZOOM = 2.5;
/* Fullscreen source: EverShop serves photos only through its /images resizer.
 * It never upscales, so w=2400 returns the upload at its own resolution (up
 * to 2400px wide) at near-lossless quality; that is as sharp as the photo is. */
const fullUrl = (src) => /^https?:\/\//.test(src) ? src : `/images?src=${encodeURIComponent(src)}&w=2400&q=92`;
const Arrow = ({ className, onClick, dir }) => (React.createElement("button", { type: "button", className: `${className || ''} custom-arrow ${dir}-arrow`, onClick: onClick, "aria-label": dir === 'prev' ? _('Previous slide') : _('Next slide') }, dir === 'prev' ? React.createElement(ChevronLeft, { "aria-hidden": true }) : React.createElement(ChevronRight, { "aria-hidden": true })));
function Lightbox({ images, start, onClose }) {
    const [index, setIndex] = useState(start);
    const [zoomed, setZoomed] = useState(false);
    const [origin, setOrigin] = useState({ x: 50, y: 50 });
    const [loaded, setLoaded] = useState({});
    const stageRef = useRef(null);
    const closeRef = useRef(null);
    const touch = useRef(null);
    const count = images.length;
    const current = images[index];
    const go = useCallback((step) => {
        if (count < 2)
            return;
        setZoomed(false);
        setIndex((i) => (i + step + count) % count);
    }, [count]);
    const pointAt = (clientX, clientY) => {
        const el = stageRef.current;
        if (!el)
            return;
        const r = el.getBoundingClientRect();
        setOrigin({
            x: Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)),
            y: Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100))
        });
    };
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') {
                if (zoomed)
                    setZoomed(false);
                else
                    onClose();
            }
            else if (e.key === 'ArrowRight')
                go(1);
            else if (e.key === 'ArrowLeft')
                go(-1);
            else if (e.key === '+' || e.key === '=')
                setZoomed(true);
            else if (e.key === '-')
                setZoomed(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [zoomed, go, onClose]);
    useEffect(() => {
        var _a;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        (_a = closeRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        return () => {
            document.body.style.overflow = prev;
        };
    }, []);
    /* Warm the neighbours so arrows feel instant. */
    useEffect(() => {
        if (count < 2)
            return;
        [1, -1].forEach((s) => {
            const img = new window.Image();
            img.src = fullUrl(images[(index + s + count) % count].url);
        });
    }, [index, count, images]);
    const toggleZoom = (e) => {
        if (e)
            pointAt(e.clientX, e.clientY);
        setZoomed((z) => !z);
    };
    return (React.createElement("div", { className: "imara-lightbox", role: "dialog", "aria-modal": "true", "aria-label": current.alt },
        React.createElement("button", { type: "button", className: "imara-lightbox__zoom", onClick: () => {
                setOrigin({ x: 50, y: 50 });
                setZoomed((z) => !z);
            }, "aria-pressed": zoomed, "aria-label": zoomed ? _('Zoom out') : _('Zoom in') }, zoomed ? React.createElement(ZoomOut, { "aria-hidden": true }) : React.createElement(ZoomIn, { "aria-hidden": true })),
        React.createElement("button", { type: "button", ref: closeRef, className: "imara-lightbox__close", onClick: onClose, "aria-label": _('Close fullscreen view') },
            React.createElement(X, { "aria-hidden": true })),
        React.createElement("div", { ref: stageRef, className: `imara-lightbox__stage${zoomed ? ' is-zoomed' : ''}`, onClick: (e) => {
                var _a;
                if ((_a = touch.current) === null || _a === void 0 ? void 0 : _a.moved)
                    return;
                toggleZoom(e);
            }, onMouseMove: (e) => zoomed && pointAt(e.clientX, e.clientY), onTouchStart: (e) => {
                const t = e.touches[0];
                touch.current = { x: t.clientX, y: t.clientY, moved: false };
            }, onTouchMove: (e) => {
                const t = e.touches[0];
                if (!touch.current)
                    return;
                if (Math.abs(t.clientX - touch.current.x) + Math.abs(t.clientY - touch.current.y) > 8) {
                    touch.current.moved = true;
                }
                if (zoomed)
                    pointAt(t.clientX, t.clientY);
            }, onTouchEnd: (e) => {
                const start0 = touch.current;
                if (!start0)
                    return;
                const t = e.changedTouches[0];
                const dx = t.clientX - start0.x;
                if (!zoomed && start0.moved && Math.abs(dx) > 50)
                    go(dx < 0 ? 1 : -1);
                setTimeout(() => {
                    touch.current = null;
                }, 0);
            } },
            !loaded[current.url] && React.createElement("span", { className: "imara-lightbox__spinner", "aria-hidden": true }),
            React.createElement("img", { key: current.url, src: fullUrl(current.url), alt: current.alt, className: `imara-lightbox__img${loaded[current.url] ? ' is-ready' : ''}`, style: {
                    transform: zoomed ? `scale(${ZOOM})` : 'scale(1)',
                    transformOrigin: `${origin.x}% ${origin.y}%`
                }, onLoad: () => setLoaded((l) => ({ ...l, [current.url]: true })), draggable: false })),
        count > 1 && (React.createElement(React.Fragment, null,
            React.createElement("button", { type: "button", className: "imara-lightbox__nav imara-lightbox__nav--prev", onClick: () => go(-1), "aria-label": _('Previous slide') },
                React.createElement(ChevronLeft, { "aria-hidden": true })),
            React.createElement("button", { type: "button", className: "imara-lightbox__nav imara-lightbox__nav--next", onClick: () => go(1), "aria-label": _('Next slide') },
                React.createElement(ChevronRight, { "aria-hidden": true })),
            React.createElement("div", { className: "imara-lightbox__dots", role: "tablist" }, images.map((img, i) => (React.createElement("button", { type: "button", key: img.url + i, role: "tab", "aria-selected": i === index, "aria-label": `${i + 1} / ${count}`, className: `imara-lightbox__dot${i === index ? ' is-active' : ''}`, onClick: () => {
                    setZoomed(false);
                    setIndex(i);
                } }))))))));
}
export const Media = ({ imageSize: imageSizeProp, thumbnailSize: thumbnailSizeProp }) => {
    const catalogDimensions = useCatalogImageDimensions();
    const product = useProduct();
    const [openAt, setOpenAt] = useState(null);
    const triggerRef = useRef(null);
    const imageSize = imageSizeProp !== null && imageSizeProp !== void 0 ? imageSizeProp : deriveProductImageSize(1280, catalogDimensions);
    const thumbnailSize = thumbnailSizeProp !== null && thumbnailSizeProp !== void 0 ? thumbnailSizeProp : deriveProductImageSize(200, catalogDimensions);
    const images = [];
    if (product.image)
        images.push({ url: product.image.url, alt: product.image.alt || product.name });
    (product.gallery || []).forEach((img) => images.push({ url: img.url, alt: img.alt || product.name }));
    const settings = {
        dots: images.length > 1,
        dotsClass: 'slick-dots slick-thumb',
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: images.length > 1,
        prevArrow: React.createElement(Arrow, { dir: "prev" }),
        nextArrow: React.createElement(Arrow, { dir: "next" }),
        customPaging: (i) => { var _a; return (React.createElement("div", { className: "thumbnail-wrapper" },
            React.createElement(Image, { src: (_a = images[i]) === null || _a === void 0 ? void 0 : _a.url, alt: `Thumbnail ${i + 1}`, width: thumbnailSize.width, height: thumbnailSize.height, sizes: "100px", objectFit: "contain" }))); }
    };
    const close = useCallback(() => {
        var _a;
        setOpenAt(null);
        (_a = triggerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
    }, []);
    return (React.createElement("div", { className: "product-media-container" },
        React.createElement("div", { className: "main-image-container" }, images.length > 0 ? (React.createElement(SliderComponent, { ...settings, className: "product-slider" }, images.map((image, index) => (React.createElement("div", { key: image.url + index },
            React.createElement("button", { type: "button", className: "product-image", onClick: (e) => {
                    triggerRef.current = e.currentTarget;
                    setOpenAt(index);
                }, "aria-label": `${_('Zoom in')}: ${image.alt}`, style: { aspectRatio: `${imageSize.width} / ${imageSize.height}` } },
                React.createElement(Image, { src: image.url, alt: image.alt, width: imageSize.width, height: imageSize.height, sizes: "(max-width: 1024px) 100vw, 50vw", objectFit: "scale-down", quality: 90 }))))))) : (React.createElement("div", { className: "w-full h-full flex items-center justify-center py-24 bg-muted" },
            React.createElement(ProductNoThumbnail, { className: "w-48 h-48" })))),
        openAt !== null && typeof document !== 'undefined'
            ? createPortal(React.createElement(Lightbox, { images: images, start: openAt, onClose: close }), document.body)
            : null));
};
