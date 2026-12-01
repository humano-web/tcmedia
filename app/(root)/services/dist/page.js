"use strict";
exports.__esModule = true;
exports.metadata = void 0;
var title_1 = require("@/components/title");
var site_content_1 = require("@/content/site-content");
var footer_1 = require("@/components/footer");
exports.metadata = {
    title: "Services",
    description: site_content_1.servicesContent.intro,
    keywords: ["services", "pricing", "hours", "booking"]
};
function ServicesPage() {
    return (React.createElement(React.Fragment, null,
        React.createElement(title_1["default"], { name: site_content_1.servicesContent.title, description: site_content_1.servicesContent.intro }),
        React.createElement("div", { className: "w-full min-h-screen bg-tcgreen-light/75 px-6 pt-48 text-tcgreen-dark md:px-16 snap-start snap-always" },
            React.createElement("div", { className: "mx-auto max-w-6xl" },
                React.createElement("div", { className: "grid gap-6 md:grid-cols-3" }, site_content_1.servicesContent.items.map(function (item) { return (React.createElement("article", { key: item.title, className: "rounded-2xl border-4 border-tcgreen-dark bg-tcgreen p-6 shadow-[6px_6px_0px_0px_rgba(17,39,0,1)]" },
                    React.createElement("h2", { className: "text-2xl font-black" }, item.title),
                    React.createElement("p", { className: "mt-2 text-xl font-bold" }, item.price),
                    React.createElement("p", { className: "mt-4" }, item.description),
                    item.details && React.createElement("ul", { className: "mt-4 list-disc space-y-1 pl-5" }, item.details.map(function (detail) { return React.createElement("li", { key: detail }, detail); })))); })),
                React.createElement("section", { "aria-labelledby": "booking-information", className: "my-6 rounded-2xl bg-tcgreen-dark/50 p-6" },
                    React.createElement("div", { className: "grid grid-cols-2 gap-4 text-base md:grid-cols-4" }, site_content_1.servicesContent.hours.map(function (hour) { return React.createElement("p", { className: "p-4 bg-tcgreen-dark text-tcgreen-light rounded-xl leading-snug", key: hour }, hour); }))))),
        React.createElement(footer_1["default"], null)));
}
exports["default"] = ServicesPage;
