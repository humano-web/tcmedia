"use client";
"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var link_1 = require("next/link");
var framer_motion_1 = require("framer-motion");
var react_1 = require("react");
var Sponsors = function () {
    var _a = framer_motion_1.useAnimate(), scope = _a[0], animate = _a[1];
    var isInView = framer_motion_1.useInView(scope, { once: true });
    react_1.useEffect(function () {
        if (isInView && scope.current) {
            animate([
                [scope.current, { left: "0", top: "0" }, { delay: 0.5, duration: 0.3, ease: "easeInOut" }],
            ]);
        }
    }, [isInView, animate, scope]);
    return (React.createElement("div", { className: "flex flex-col items-center justify-center w-full h-auto gap-4 px-4 py-6 text-tcteal-dark dark:text-tcteal-light min-h-screen snap-start snap-always" },
        React.createElement("h2", { className: "pt-10 text-9xl tracking-tighter font-black " }, "Our Sponsors"),
        React.createElement("div", { ref: scope, className: "grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 bg-tcteal-dark/80 dark:bg-tcteal/80 p-8 rounded-3xl w-full max-w-6xl items-center justify-center border-4 border-tcteal dark:border-tcteal-light long-shadow-teal dark:long-shadow-teal-light relative left-1 top-1" },
            React.createElement(link_1["default"], { href: "https://thurstonedc.com/", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_1.png", width: 200, height: 100, alt: "Thurston EDC", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "https://thurstonchamber.com/", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_3.png", width: 200, height: 100, alt: "Thurston County Chamber", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "https://www.thurstontalk.com/", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_4.png", width: 200, height: 100, alt: "Thurston Talk", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "https://www.heritagebanknw.com/home", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_5.png", width: 200, height: 100, alt: "Heritage Bank", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "https://www.olympiawa.gov/community/arts,_culture___heritage/cultural_access.php", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_6.png", width: 200, height: 100, alt: "Inspire Olympia", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "http://music6000.com/", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_7.png", width: 200, height: 100, alt: "Music 6000", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "http://www.olyfed.com/", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_8.png", width: 200, height: 100, alt: "Olympia Federal Savings", className: "w-full h-auto" })),
            React.createElement(link_1["default"], { href: "https://www.thecommunityfoundation.com/", target: "_blank", rel: "noopener noreferrer" },
                React.createElement(image_1["default"], { src: "/sponsor_9.png", width: 200, height: 100, alt: "Community Foundation of South Puget Sound", className: "w-full h-auto" })))));
};
exports["default"] = Sponsors;
