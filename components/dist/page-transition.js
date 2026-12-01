"use client";
"use strict";
exports.__esModule = true;
exports.startPageTransition = void 0;
var react_1 = require("react");
var navigation_1 = require("next/navigation");
var TRANSITION_EVENT = "tcmedia:navigation-start";
var COVER_DURATION = 260;
var REVEAL_DURATION = 280;
function startPageTransition() {
    window.dispatchEvent(new Event(TRANSITION_EVENT));
}
exports.startPageTransition = startPageTransition;
function PageTransition(_a) {
    var children = _a.children;
    var pathname = navigation_1.usePathname();
    var _b = react_1.useState("idle"), phase = _b[0], setPhase = _b[1];
    var navigationPending = react_1.useRef(false);
    var startedAt = react_1.useRef(0);
    var resetTimer = react_1.useRef(undefined);
    var fallbackTimer = react_1.useRef(undefined);
    var reveal = react_1.useCallback(function () {
        if (!navigationPending.current) {
            return;
        }
        navigationPending.current = false;
        window.clearTimeout(fallbackTimer.current);
        window.clearTimeout(resetTimer.current);
        setPhase("revealing");
        resetTimer.current = window.setTimeout(function () { return setPhase("idle"); }, REVEAL_DURATION);
    }, []);
    react_1.useEffect(function () {
        var start = function () {
            window.clearTimeout(resetTimer.current);
            window.clearTimeout(fallbackTimer.current);
            navigationPending.current = true;
            startedAt.current = performance.now();
            setPhase("covering");
            fallbackTimer.current = window.setTimeout(reveal, 1500);
        };
        window.addEventListener(TRANSITION_EVENT, start);
        return function () {
            window.removeEventListener(TRANSITION_EVENT, start);
            window.clearTimeout(resetTimer.current);
            window.clearTimeout(fallbackTimer.current);
        };
    }, [reveal]);
    react_1.useEffect(function () {
        if (!navigationPending.current) {
            return;
        }
        var remainingCoverTime = Math.max(0, COVER_DURATION - (performance.now() - startedAt.current));
        resetTimer.current = window.setTimeout(reveal, remainingCoverTime);
    }, [pathname, reveal]);
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "page-transition", "data-phase": phase, "aria-hidden": "true" },
            React.createElement("div", { className: "page-transition-panel page-transition-panel-lime" }),
            React.createElement("div", { className: "page-transition-panel page-transition-panel-teal" })),
        React.createElement("div", { key: pathname, className: "page-content-enter w-full" }, children)));
}
exports["default"] = PageTransition;
