import React from 'react';
export default function Logo({ dashboardUrl }) {
    return (React.createElement("div", { className: "logo flex items-center" },
        React.createElement("a", { href: dashboardUrl, "aria-label": "Imara admin", style: {
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '1.375rem',
                fontWeight: 600,
                letterSpacing: '0.28em',
                lineHeight: 1,
                color: '#5b1f24',
                textDecoration: 'none',
                textTransform: 'uppercase'
            } }, "Imara")));
}
export const layout = {
    areaId: 'header',
    sortOrder: 10
};
export const query = `
  query query {
    dashboardUrl: url(routeId:"dashboard")
  }
`;
