import React from 'react';

/** Widget-picker thumbnail for editorial tiles. */
export default function EditorialTilesPreview() {
  const tile = (bg: string) => ({ background: bg, height: 106, padding: 8, color: '#f7f3ec', fontSize: 7, letterSpacing: '0.18em', fontFamily: 'sans-serif' }) as const;
  return (
    <div style={{ height: 130, background: '#f7f3ec', padding: 12, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2 }}>
      <div style={tile('#8a6f55')}>TIMELESS<br />LAYERS</div>
      <div style={tile('#6e5a4b')}>THE<br />FINISHING</div>
      <div style={tile('#a08a72')}>DESIGNED<br />TO LAST</div>
    </div>
  );
}
