import React from 'react';
/** Widget-picker thumbnail for editorial tiles. */
export default function EditorialTilesPreview() {
    const tile = (bg) => ({ background: bg, height: 106, padding: 8, color: '#f7f3ec', fontSize: 7, letterSpacing: '0.18em', fontFamily: 'sans-serif' });
    return (React.createElement("div", { style: { height: 130, background: '#f7f3ec', padding: 12, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2 } },
        React.createElement("div", { style: tile('#8a6f55') },
            "TIMELESS",
            React.createElement("br", null),
            "LAYERS"),
        React.createElement("div", { style: tile('#6e5a4b') },
            "THE",
            React.createElement("br", null),
            "FINISHING"),
        React.createElement("div", { style: tile('#a08a72') },
            "DESIGNED",
            React.createElement("br", null),
            "TO LAST")));
}
