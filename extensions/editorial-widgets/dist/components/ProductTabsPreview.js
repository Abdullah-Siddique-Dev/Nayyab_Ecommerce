import React from 'react';
/** Widget-picker thumbnail for product tabs. */
export default function ProductTabsPreview() {
    const cell = { background: '#efe8dc', height: 62 };
    return (React.createElement("div", { style: { height: 130, background: '#f7f3ec', padding: 12, fontFamily: 'sans-serif' } },
        React.createElement("div", { style: { display: 'flex', gap: 12, justifyContent: 'center', fontSize: 7, letterSpacing: '0.12em', color: '#1d1a16' } },
            React.createElement("span", { style: { borderBottom: '1px solid #1d1a16' } }, "BEST SELLERS"),
            React.createElement("span", { style: { color: '#6b635a' } }, "NEW IN"),
            React.createElement("span", { style: { color: '#6b635a' } }, "FORMALS")),
        React.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginTop: 10 } },
            React.createElement("div", { style: cell }),
            React.createElement("div", { style: cell }),
            React.createElement("div", { style: cell }),
            React.createElement("div", { style: cell })),
        React.createElement("div", { style: { margin: '8px auto 0', width: 70, height: 10, border: '1px solid #1d1a16' } })));
}
