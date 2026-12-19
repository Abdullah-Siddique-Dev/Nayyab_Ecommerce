import React from 'react';
/** Widget-picker thumbnail for product tabs. */ export default function ProductTabsPreview() {
    const cell = {
        background: '#efe8dc',
        height: 62
    };
    return /*#__PURE__*/ React.createElement("div", {
        style: {
            height: 130,
            background: '#f7f3ec',
            padding: 12,
            fontFamily: 'sans-serif'
        }
    }, /*#__PURE__*/ React.createElement("div", {
        style: {
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            fontSize: 7,
            letterSpacing: '0.12em',
            color: '#1d1a16'
        }
    }, /*#__PURE__*/ React.createElement("span", {
        style: {
            borderBottom: '1px solid #1d1a16'
        }
    }, "BEST SELLERS"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: '#6b635a'
        }
    }, "NEW IN"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: '#6b635a'
        }
    }, "FORMALS")), /*#__PURE__*/ React.createElement("div", {
        style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4,1fr)',
            gap: 6,
            marginTop: 10
        }
    }, /*#__PURE__*/ React.createElement("div", {
        style: cell
    }), /*#__PURE__*/ React.createElement("div", {
        style: cell
    }), /*#__PURE__*/ React.createElement("div", {
        style: cell
    }), /*#__PURE__*/ React.createElement("div", {
        style: cell
    })), /*#__PURE__*/ React.createElement("div", {
        style: {
            margin: '8px auto 0',
            width: 70,
            height: 10,
            border: '1px solid #1d1a16'
        }
    }));
}
