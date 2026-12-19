import React from 'react';
/** Widget-picker thumbnail for the editorial hero. */ export default function EditorialHeroPreview() {
    return /*#__PURE__*/ React.createElement("div", {
        style: {
            position: 'relative',
            height: 130,
            background: 'linear-gradient(90deg,#f7f3ec 0 45%,#d9c7ae 45% 100%)',
            padding: 14,
            fontFamily: 'Georgia, serif'
        }
    }, /*#__PURE__*/ React.createElement("div", {
        style: {
            fontSize: 7,
            letterSpacing: '0.2em',
            color: '#6b635a',
            fontFamily: 'sans-serif'
        }
    }, "NEW SEASON"), /*#__PURE__*/ React.createElement("div", {
        style: {
            fontSize: 15,
            lineHeight: 1.05,
            color: '#1d1a16',
            marginTop: 6
        }
    }, "FORM FOR", /*#__PURE__*/ React.createElement("br", null), "EVERY DAY"), /*#__PURE__*/ React.createElement("div", {
        style: {
            width: 54,
            height: 12,
            background: '#5b1f24',
            marginTop: 10
        }
    }), /*#__PURE__*/ React.createElement("div", {
        style: {
            position: 'absolute',
            left: 14,
            bottom: 10,
            fontSize: 7,
            color: '#1d1a16',
            fontFamily: 'sans-serif',
            letterSpacing: '0.1em'
        }
    }, "01   02   03"));
}
