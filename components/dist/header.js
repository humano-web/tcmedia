"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var link_1 = require("@/components/link");
var image_1 = require("next/image");
var logo_1 = require("./logo");
var logoMobile_1 = require("./logoMobile");
var menu_1 = require("./menu");
var themeToggle_1 = require("./themeToggle");
function Header() {
    var _a = react_1.useState(false), open = _a[0], setOpen = _a[1];
    // Lock body scroll while drawer is open
    react_1.useEffect(function () {
        document.body.style.overflow = open ? "hidden" : "";
        return function () {
            document.body.style.overflow = "";
        };
    }, [open]);
    return (React.createElement(React.Fragment, null,
        React.createElement("header", { className: "fixed left-0 right-0 z-50 items-center justify-center hidden object-center gap-3 pt-8 lg:flex lg:flex-row" },
            React.createElement("div", { className: "relative items-center self-stretch justify-center basis-6 md:flex" },
                React.createElement("div", { "data-svg-wrapper": true, className: "scale-125" },
                    React.createElement("svg", { width: "102", height: "102", viewBox: "0 0 102 102", className: "absolute origin-center slow-spinner left-1 top-1", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { d: "M87.2139 14.4387L85.2146 33.3046L101.653 42.7762L88.9461 56.8639L96.6774 74.1886L78.117 78.1171L74.1886 96.6774L56.8639 88.9461L42.7762 101.653L33.3046 85.2147L14.4387 87.214L16.438 68.3481L-4.90966e-05 58.8764L12.7065 44.7888L4.97519 27.464L23.5356 23.5356L27.464 4.97524L44.7887 12.7066L58.8764 -1.89506e-08L68.348 16.438L87.2139 14.4387Z", fill: "#002828" })),
                    React.createElement("svg", { width: "102", height: "102", viewBox: "0 0 102 102", className: "origin-center slow-spinner", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
                        React.createElement("path", { d: "M87.2139 14.4387L85.2146 33.3046L101.653 42.7762L88.9461 56.8639L96.6774 74.1886L78.117 78.1171L74.1886 96.6774L56.8639 88.9461L42.7762 101.653L33.3046 85.2147L14.4387 87.214L16.438 68.3481L-4.90966e-05 58.8764L12.7065 44.7888L4.97519 27.464L23.5356 23.5356L27.464 4.97524L44.7887 12.7066L58.8764 -1.89506e-08L68.348 16.438L87.2139 14.4387Z", fill: "#1EBDBD" }))),
                React.createElement("div", { className: "size-32 md:flex absolute origin-center rotate-[-30deg] justify-center items-center text-tcteal md:text-4xl font-extrabold font-['Montserrat'] leading-7 tracking-tighter", style: {
                        WebkitTextFillColor: "white",
                        WebkitTextStrokeWidth: "10px",
                        WebkitTextStrokeColor: "#1EBDBD"
                    } },
                    "Donate",
                    React.createElement("br", null),
                    "Today!"),
                React.createElement("div", { className: "size-32 flex absolute origin-center rotate-[-30deg] justify-center items-center text-tcteal-dark text-4xl font-extrabold font-['Montserrat'] leading-7 tracking-tighter" },
                    "Donate",
                    React.createElement("br", null),
                    "Today!")),
            React.createElement("div", { className: "py-4 relative bg-tcteal/75 rounded-full border-6 border-tcteal-dark md:flex justify-center items-center gap-2 long-shadow-teal-dark dark:long-shadow-green dark:bg-[#0b1f1f]/90 dark:border-tcgreen" },
                React.createElement("div", { className: "items-center justify-start h-16 md:flex-1 md:flex" },
                    React.createElement("div", { className: "items-center content-center self-stretch justify-start gap-4 px-4 md:flex md:flex-wrap" },
                        React.createElement(logo_1["default"], null),
                        React.createElement(menu_1["default"], null))),
                React.createElement("div", { className: "relative items-center justify-center rounded-full size-20 bg-tcteal-dark dark:bg-tcgreen md:flex me-3" },
                    React.createElement("div", { className: "absolute rounded-full size-20 bg-tcteal-dark dark:bg-tcgreen animate-ping" }),
                    React.createElement("div", { className: "w-24 h-16 absolute md:flex items-center justify-center md:text-5xl font-bold font-['Montserrat']", style: {
                            WebkitTextFillColor: "white",
                            WebkitTextStrokeWidth: "15px",
                            WebkitTextStrokeColor: "#002828"
                        } }, "LIVE"),
                    React.createElement("div", { className: "w-24 h-16 absolute text-white md:flex items-center justify-center md:text-5xl font-bold font-['Montserrat']" }, "LIVE"))),
            React.createElement("div", { className: "flex flex-row md:hidden absolute top-10 right-5 text-md font-bold font-['Montserrat'] text-white" },
                React.createElement(image_1["default"], { alt: "", width: 168, height: 64, className: "block w-24 h-auto text-shadow-black dark:hidden", src: "/tc_white.png", preload: true }),
                React.createElement("span", { className: "text-3xl font-bold font-['Montserrat'] text-white text-shadow-lg leading-6 tracking-tighter flex items-end text-shadow-black" },
                    "TC",
                    React.createElement("br", null),
                    "Media")),
            React.createElement("div", { className: "absolute top-3 right-3" },
                React.createElement(themeToggle_1["default"], null))),
        React.createElement("header", { className: "fixed z-50 top-3 left-3 right-3 lg:hidden" },
            React.createElement("div", { className: "flex items-center justify-between px-3 py-2 rounded-full" },
                React.createElement(link_1["default"], { href: "/", className: "w-30" },
                    React.createElement(logoMobile_1["default"], null)),
                React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement(themeToggle_1["default"], null),
                    React.createElement("button", { type: "button", "aria-label": open ? "Close menu" : "Open menu", "aria-expanded": open, "aria-controls": "mobile-nav-drawer", onClick: function () { return setOpen(function (v) { return !v; }); }, className: "flex items-center justify-center w-8 h-8 transition-transform rounded-full active:scale-95" },
                        React.createElement("span", { className: "relative block w-8 h-6" },
                            React.createElement("span", { className: "absolute left-0 top-0 h-1 w-8 bg-tcteal rounded-full transition-transform duration-200 dark:bg-tcgreen " + (open ? "translate-y-1.5 rotate-45" : "") }),
                            React.createElement("span", { className: "absolute left-0 top-2.5 h-1 w-8 bg-tcteal rounded-full transition-opacity duration-150 dark:bg-tcgreen " + (open ? "opacity-0" : "opacity-100") }),
                            React.createElement("span", { className: "absolute left-0 bottom-0 h-1 w-8 bg-tcteal rounded-full transition-transform duration-200 dark:bg-tcgreen " + (open ? "-translate-y-1.5 -rotate-45" : "") })))))),
        React.createElement("div", { onClick: function () { return setOpen(false); }, "aria-hidden": "true", className: "fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden " + (open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none") }),
        React.createElement("nav", { id: "mobile-nav-drawer", "aria-hidden": !open, className: "fixed top-0 right-0 z-50 h-full w-72 max-w-[80%] bg-neutral-950 shadow-xl transition-transform duration-300 ease-out lg:hidden dark:bg-[#081414] " + (open ? "translate-x-0" : "translate-x-full") },
            React.createElement("div", { className: "flex items-center justify-between px-5 pt-5 pb-3" },
                React.createElement("span", { className: "text-sm font-semibold text-white font-montserrat" }, "Menu"),
                React.createElement("button", { type: "button", "aria-label": "Close menu", onClick: function () { return setOpen(false); }, className: "flex items-center justify-center w-8 h-8 rounded-full bg-tcgreen" },
                    React.createElement("span", { className: "relative block w-4 h-4" },
                        React.createElement("span", { className: "absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 rotate-45 bg-black" }),
                        React.createElement("span", { className: "absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 -rotate-45 bg-black" })))),
            React.createElement("ul", { className: "flex flex-col px-2 pt-2" }),
            React.createElement("div", { className: "px-5 pt-6" },
                React.createElement(link_1["default"], { href: "/donate", onClick: function () { return setOpen(false); }, className: "block w-full py-3 font-semibold text-center rounded-full bg-tcgreen" }, "Donate Today")))));
}
exports["default"] = Header;
