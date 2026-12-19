import React from 'react';
export default function CopyRight({ themeConfig }) {
    const text = (themeConfig === null || themeConfig === void 0 ? void 0 : themeConfig.copyRight) || `© ${new Date().getFullYear()} Imara`;
    return (React.createElement("div", { className: "copyright" },
        React.createElement("span", null, text.replace(/EverShop/g, 'Imara'))));
}
export const layout = {
    areaId: 'footerLeft',
    sortOrder: 10
};
export const query = `
  query query {
    themeConfig {
      copyRight
    }
  }
`;
