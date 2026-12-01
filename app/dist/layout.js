"use strict";
exports.__esModule = true;
exports.metadata = void 0;
var google_1 = require("next/font/google");
var header_1 = require("@/components/header");
var page_transition_1 = require("@/components/page-transition");
require("./globals.css");
var montserrat = google_1.Montserrat({
    variable: "--font-montserrat",
    subsets: ["latin"]
});
var montserratAlternates = google_1.Montserrat_Alternates({
    variable: "--font-montserrat-alternates",
    weight: ["900"],
    subsets: ["latin"]
});
var geistMono = google_1.Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});
exports.metadata = {
    metadataBase: new URL("https://tcmedia.org"),
    title: {
        "default": "TC Media",
        template: "%s | TC Media"
    },
    description: "TC Media website for classes, events, services, facilities, and volunteer opportunities.",
    applicationName: "TC Media",
    keywords: [
        "TC Media",
        "media classes",
        "events",
        "facilities",
        "services",
        "volunteer",
    ],
    manifest: "/site.webmanifest",
    icons: {
        apple: "/apple-touch-icon.png",
        icon: [
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        ]
    },
    openGraph: {
        type: "website",
        siteName: "TC Media",
        title: "TC Media",
        description: "TC Media website for classes, events, services, facilities, and volunteer opportunities.",
        url: "https://tcmedia.ca"
    },
    twitter: {
        card: "summary_large_image",
        title: "TC Media",
        description: "TC Media website for classes, events, services, facilities, and volunteer opportunities."
    }
};
function RootLayout(_a) {
    var children = _a.children;
    return (React.createElement("html", { lang: "en", suppressHydrationWarning: true, className: montserrat.variable + " " + geistMono.variable + " " + montserratAlternates.variable + " antialiased" },
        React.createElement("body", { suppressHydrationWarning: true, className: "2xl:flex 2xl:flex-col gradient-background font-['Montserrat']" },
            React.createElement("main", { className: "w-full h-screen overflow-y-scroll overflow-x-hidden relative 2xl:inline-flex 2xl:flex-col justify-start items-start snap-mandatory snap-y" },
                React.createElement(header_1["default"], null),
                React.createElement(page_transition_1["default"], null, children)))));
}
exports["default"] = RootLayout;
