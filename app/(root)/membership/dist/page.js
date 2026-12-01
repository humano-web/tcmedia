"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.metadata = void 0;
var title_1 = require("@/components/title");
var site_content_1 = require("@/content/site-content");
var footer_1 = require("@/components/footer");
exports.metadata = {
    title: "Membership",
    keywords: ["membership", "plans", "perks", "join"],
    description: (await site_content_1.getMembershipContent()).intro
};
function MembershipPage() {
    return __awaiter(this, void 0, void 0, function () {
        var membershipContent, membershipSchema;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, site_content_1.getMembershipContent()];
                case 1:
                    membershipContent = _a.sent();
                    membershipSchema = {
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": ["WebPage", "CollectionPage"],
                                "@id": "https://tcmedia.org/membership",
                                url: "https://tcmedia.org/membership",
                                name: membershipContent.title,
                                description: membershipContent.intro,
                                isPartOf: { "@id": "https://tcmedia.org/#website" },
                                about: { "@id": "https://tcmedia.org/#organization" },
                                mainEntity: { "@id": "https://tcmedia.org/membership#service" }
                            },
                            {
                                "@type": "WebSite",
                                "@id": "https://tcmedia.org/#website",
                                url: "https://tcmedia.org",
                                name: "TCMedia",
                                publisher: { "@id": "https://tcmedia.org/#organization" }
                            },
                            {
                                "@type": "Organization",
                                "@id": "https://tcmedia.org/#organization",
                                name: "TCMedia",
                                url: "https://tcmedia.org"
                            },
                            {
                                "@type": "Service",
                                "@id": "https://tcmedia.org/membership#service",
                                name: "TCMedia membership",
                                description: membershipContent.intro,
                                provider: { "@id": "https://tcmedia.org/#organization" },
                                hasOfferCatalog: {
                                    "@type": "OfferCatalog",
                                    name: "Membership plans",
                                    itemListElement: membershipContent.plans.map(function (plan) { return ({
                                        "@type": "Offer",
                                        name: plan.title,
                                        description: plan.description,
                                        priceSpecification: plan.title === "Media Maker"
                                            ? [
                                                { "@type": "UnitPriceSpecification", price: 25, priceCurrency: "USD", unitText: "MONTH" },
                                                { "@type": "UnitPriceSpecification", price: 275, priceCurrency: "USD", unitText: "YEAR" },
                                            ]
                                            : plan.title === "Non-Profit Organizations"
                                                ? [
                                                    { "@type": "UnitPriceSpecification", price: 50, priceCurrency: "USD", unitText: "MONTH" },
                                                    { "@type": "UnitPriceSpecification", price: 550, priceCurrency: "USD", unitText: "YEAR" },
                                                ]
                                                : [
                                                    { "@type": "UnitPriceSpecification", price: 75, priceCurrency: "USD", unitText: "MONTH" },
                                                    { "@type": "UnitPriceSpecification", price: 825, priceCurrency: "USD", unitText: "YEAR" },
                                                ],
                                        seller: { "@id": "https://tcmedia.org/#organization" }
                                    }); })
                                }
                            },
                        ]
                    };
                    return [2 /*return*/, (React.createElement("div", { className: "h-entry" },
                            React.createElement("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: JSON.stringify(membershipSchema) } }),
                            React.createElement("span", { className: "p-name sr-only" }, membershipContent.title),
                            React.createElement("span", { className: "p-summary sr-only" }, membershipContent.intro),
                            React.createElement("div", { className: "p-author h-card sr-only" },
                                React.createElement("span", { className: "p-name" }, "TCMedia"),
                                React.createElement("a", { className: "u-url", href: "https://tcmedia.org" }, "https://tcmedia.org")),
                            React.createElement(title_1["default"], { name: membershipContent.title, description: membershipContent.intro }),
                            React.createElement("div", { className: "bg-tcgreen-light min-h-screen  text-tcgreen-dark snap-start snap-always" },
                                React.createElement("div", { className: "" },
                                    React.createElement("div", { className: "grid lg:grid-cols-4" },
                                        React.createElement("div", { className: "p-6 text-lg flex flex-col justify-center" }, membershipContent.note),
                                        membershipContent.plans.map(function (plan) {
                                            var _a, _b;
                                            return (React.createElement("article", { key: plan.title, className: "h-product group relative min-h-screen w-full [perspective:1000px]" },
                                                React.createElement("div", { className: "relative min-h-screen w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]", style: { transformStyle: "preserve-3d" } },
                                                    React.createElement("div", { className: "absolute inset-0 flex min-h-screen flex-col justify-center bg-tcgreen-dark/50 bg-[url('/6e18cc_56c1f5d2a08c465ba2d51a7d019deb8a~mv2.jpg')] bg-cover bg-center bg-blend-multiply px-4 text-tcgreen-light", style: { backfaceVisibility: "hidden" } },
                                                        React.createElement("h2", { className: "p-name text-6xl tracking-tighter font-black wrap-anywhere" }, plan.title)),
                                                    React.createElement("div", { className: "absolute inset-0 flex min-h-screen flex-col justify-center bg-tcgreen px-6 text-tcgreen-dark [transform:rotateY(180deg)]", style: { backfaceVisibility: "hidden" } },
                                                        React.createElement("p", { className: "text-sm uppercase tracking-[0.2em]" }, "Membership perks"),
                                                        React.createElement("h3", { className: "mt-3 text-2xl font-black" }, plan.title),
                                                        React.createElement("p", { className: "p-description sr-only" }, plan.description),
                                                        React.createElement("p", { className: "mt-2 text-lg font-bold" },
                                                            plan.price,
                                                            React.createElement("span", { className: "p-price sr-only" }, (_a = plan.price.match(/\$(\d+)\/month/)) === null || _a === void 0 ? void 0 : _a[1]),
                                                            React.createElement("span", { className: "p-price sr-only" }, (_b = plan.price.match(/\$(\d+) annually/)) === null || _b === void 0 ? void 0 : _b[1])),
                                                        React.createElement("ul", { className: "mt-5 list-disc space-y-2 pl-5 text-base" }, plan.details.map(function (detail) { return (React.createElement("li", { key: plan.title + "-" + detail }, detail)); })),
                                                        React.createElement("button", { className: "mt-8 inline-flex w-fit items-center justify-center rounded-full bg-tcgreen-light px-5 py-2 text-sm font-bold uppercase tracking-wide text-tcgreen-dark transition-colors hover:bg-white" }, "Join now")))));
                                        })))),
                            React.createElement(footer_1["default"], null)))];
            }
        });
    });
}
exports["default"] = MembershipPage;
