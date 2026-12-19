import React from 'react';

/** Admin header logo. Replaces core's `all/Logo` (EverShop mark) with the Imara wordmark. */
interface LogoProps {
  dashboardUrl: string;
}

export default function Logo({ dashboardUrl }: LogoProps): React.ReactElement {
  return (
    <div className="logo flex items-center">
      <a
        href={dashboardUrl}
        aria-label="Imara admin"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '1.375rem',
          fontWeight: 600,
          letterSpacing: '0.28em',
          lineHeight: 1,
          color: '#5b1f24',
          textDecoration: 'none',
          textTransform: 'uppercase'
        }}
      >
        Imara
      </a>
    </div>
  );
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
