import React from 'react';
/** Widget-picker thumbnail for the story timeline. */
export default function EditorialStoryPreview() {
    const dot = (left, on = false) => ({ position: 'absolute', left, top: -3, width: 7, height: 7, borderRadius: 9, background: on ? '#a8834b' : '#ece4d6' });
    return (React.createElement("div", { style: { height: 130, background: '#1d1a16', color: '#ece4d6', padding: 12, position: 'relative', fontFamily: 'Georgia, serif' } },
        React.createElement("div", { style: { fontSize: 13, lineHeight: 1.05, width: 70 } }, "It starts with the cloth"),
        React.createElement("div", { style: { position: 'absolute', left: 92, top: 12, width: 38, height: 52, background: '#6e5a4b' } }),
        React.createElement("div", { style: { position: 'absolute', right: 12, top: 34, width: 50, fontSize: 5, fontFamily: 'sans-serif', opacity: 0.8 } }, "Text beside the photograph."),
        React.createElement("div", { style: { position: 'absolute', left: 12, right: 12, bottom: 18, height: 1, background: 'rgba(236,228,214,0.35)' } },
            React.createElement("span", { style: dot('0%', true) }),
            React.createElement("span", { style: dot('33%') }),
            React.createElement("span", { style: dot('66%') }),
            React.createElement("span", { style: dot('97%') }))));
}
