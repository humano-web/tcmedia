"use strict";
exports.__esModule = true;
var link_1 = require("next/link");
function NotFound() {
    return (React.createElement(React.Fragment, null,
        React.createElement("style", null, "\n        @keyframes b {\n          100% {\n            background-position: 50% 0, 60% 50%;\n          }\n        }\n      "),
        React.createElement("main", { className: "grid min-h-screen w-full place-items-center px-4 py-8", style: {
                background: "repeating-radial-gradient(#000 0 0.0001%, #fff 0 0.0002%) 50% 0 / 2500px 2500px, repeating-conic-gradient(#000 0 0.0001%, #fff 0 0.0002%) 60% 60% / 2500px 2500px",
                backgroundBlendMode: "difference",
                animation: "b 0.2s infinite alternate"
            } },
            React.createElement("div", { className: "w-full max-w-3xl px-8 py-12 text-center" },
                React.createElement("p", { className: "m-0 text-9xl font-extrabold leading-none tracking-[-0.08em] text-white/50" }, "404"),
                React.createElement("h1", { className: "mt-4 mb-3 text-3xl font-bold leading-2 text-black/50" }, "Page not found"),
                React.createElement("p", { className: "mb-6 text-[1.05rem] leading-7 text-black/50" }, "The page you are looking for does not exist or may have been moved."),
                React.createElement(link_1["default"], { href: "/", className: "inline-block rounded-full bg-black/50 px-6 py-3 font-bold text-white/50 no-underline transition-all duration-200 hover:bg-black/70" }, "Go back home")))));
}
exports["default"] = NotFound;
