import React from 'react';

/** Admin footer copyright. Replaces core's `all/CopyRight`: no "Powered by EverShop". */
interface CopyRightProps {
  themeConfig?: { copyRight?: string | null };
}

export default function CopyRight({ themeConfig }: CopyRightProps): React.ReactElement {
  const text = themeConfig?.copyRight || `© ${new Date().getFullYear()} Imara`;
  return (
    <div className="copyright">
      <span>{text.replace(/EverShop/g, 'Imara')}</span>
    </div>
  );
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
