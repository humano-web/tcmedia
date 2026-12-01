"use strict";
exports.__esModule = true;
exports.metadata = void 0;
var title_1 = require("@/components/title");
var about_timeline_1 = require("@/components/about-timeline");
var site_content_1 = require("@/content/site-content");
var footer_1 = require("@/components/footer");
exports.metadata = {
    title: "About"
};
function AboutPage() {
    return (React.createElement(React.Fragment, null,
        React.createElement(title_1["default"], { name: site_content_1.aboutContent.title, description: "Our story, mission, and community access work." }),
        React.createElement("div", { "aria-label": "TCMedia history", className: "w-full min-h-screen snap-start snap-always" },
            React.createElement("div", { className: "h-screen flex items-center justify-center relative" },
                React.createElement("h1", { className: "font-['Montserrat'] text-8xl font-bold uppercase tracking-[0.16em] text-tcteal-dark dark:text-tcteal-light w-full absolute xl:top-50 left-10 z-50", style: { textShadow: "2px 2px 0px rgba(0, 0, 0, 1)" } }, "Our story"),
                React.createElement(about_timeline_1["default"], { events: site_content_1.aboutContent.timeline }))),
        React.createElement(footer_1["default"], null)));
}
exports["default"] = AboutPage;
