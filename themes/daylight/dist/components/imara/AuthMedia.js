import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
/** Photo panel beside the sign-in and register forms. Photo ships in the theme's public/demo. */
export function AuthMedia({ photo, alt }) {
    const src = (w) => `/images?src=${encodeURIComponent(`/assets/demo/${photo}`)}&w=${w}&q=80`;
    return (React.createElement("figure", { className: "imara-auth__media" },
        React.createElement("img", { src: src(900), srcSet: `${src(540)} 540w, ${src(900)} 900w, ${src(1080)} 1080w`, sizes: "(max-width: 899px) 100vw, 45vw", width: 1080, height: 1350, alt: alt, loading: "eager", decoding: "async" }),
        React.createElement("figcaption", { className: "imara-auth__caption" },
            React.createElement("span", { className: "imara-auth__mark" }, "Imara"),
            React.createElement("span", { className: "imara-auth__line" }, _('Cloth chosen by hand, cut in small runs, made to be worn for years.')))));
}
