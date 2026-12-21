import React from 'react';
/** Widget-picker thumbnail for the editorial cover. */
export default function EditorialCoverPreview() {
    return (React.createElement("div", { style: { height: 130, position: 'relative', background: 'linear-gradient(0deg, #2a2420 0%, #6e5a4b 55%, #a08a72 100%)', fontFamily: 'Georgia, serif', color: '#f7f3ec' } },
        React.createElement("div", { style: { position: 'absolute', left: 12, bottom: 12, fontSize: 15, lineHeight: 1.05 } },
            "Made slowly.",
            React.createElement("br", null),
            "Worn for years."),
        React.createElement("div", { style: { position: 'absolute', right: 12, bottom: 14, width: 70, fontSize: 6, fontFamily: 'sans-serif', opacity: 0.85 } }, "A short line of text beside the heading.")));
}
