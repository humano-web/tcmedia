"use client";
"use strict";
exports.__esModule = true;
var card_1 = require("./card");
var hero_1 = require("./hero");
var classes = [
    {
        "id": "2d-cartoon-animation-beginning-to-advanced",
        "title": "2D Cartoon Animation - Beginning to Advanced",
        "instructor": "Hania Bielec",
        "location": "TCMedia Studio, Olympia, WA",
        "ages": "12-Adult",
        "participants": {
            "min": 3,
            "max": 23
        },
        "price": null,
        "description": "Hands-on course covering 2D animation fundamentals: sketching figures and movement, keyframes, thumbnails, perspective, key poses, facial gestures, run/walk cycles, and dialog/expression. All tools and materials provided.",
        "image": "/classes.jpg",
        "session_count": 8,
        "session_length_hours": 2,
        "recurrence": "Thursdays",
        "sessions": [
            {
                "date": "2026-08-27",
                "start": "2026-08-27T18:00:00-07:00",
                "end": "2026-08-27T20:00:00-07:00"
            },
            {
                "date": "2026-09-03",
                "start": "2026-09-03T18:00:00-07:00",
                "end": "2026-09-03T20:00:00-07:00"
            },
            {
                "date": "2026-09-10",
                "start": "2026-09-10T18:00:00-07:00",
                "end": "2026-09-10T20:00:00-07:00"
            },
            {
                "date": "2026-09-17",
                "start": "2026-09-17T18:00:00-07:00",
                "end": "2026-09-17T20:00:00-07:00"
            },
            {
                "date": "2026-09-24",
                "start": "2026-09-24T18:00:00-07:00",
                "end": "2026-09-24T20:00:00-07:00"
            },
            {
                "date": "2026-10-01",
                "start": "2026-10-01T18:00:00-07:00",
                "end": "2026-10-01T20:00:00-07:00"
            },
            {
                "date": "2026-10-08",
                "start": "2026-10-08T18:00:00-07:00",
                "end": "2026-10-08T20:00:00-07:00"
            },
            {
                "date": "2026-10-15",
                "start": "2026-10-15T18:00:00-07:00",
                "end": "2026-10-15T20:00:00-07:00"
            }
        ],
        "enroll_url": "https://anc.apm.activecommunities.com/olyparksartsrec/activity/search/detail/13685"
    },
    {
        "id": "2d-animation-class-beginner",
        "title": "2D Animation Class - Beginner",
        "instructor": "Hania Bielec",
        "location": "TCMedia Studio, Olympia, WA",
        "ages": "12-Adult",
        "participants": {
            "min": 3,
            "max": 23
        },
        "price": null,
        "description": "Intro to hand-drawn animation principles. Students learn to capture animated movement through in-class exercises, experiment with animation software, and craft a scene with key poses. Under 14 must be accompanied by a parent.",
        "image": "/Controlroom.jpg",
        "session_count": 2,
        "session_length_hours": 2,
        "recurrence": null,
        "sessions": [
            {
                "date": "2026-09-01",
                "start": "2026-09-01T18:00:00-07:00",
                "end": "2026-09-01T20:00:00-07:00"
            },
            {
                "date": "2026-09-02",
                "start": "2026-09-02T18:00:00-07:00",
                "end": "2026-09-02T20:00:00-07:00"
            }
        ],
        "enroll_url": "https://anc.apm.activecommunities.com/olyparksartsrec/activity/search/detail/13571"
    },
    {
        "id": "camera-podcast-youtube-media-workshops",
        "title": "Camera, Podcast, Youtube and More Media Workshops",
        "instructor": "TCMedia Staff",
        "location": "TCMedia Studio, Olympia, WA",
        "ages": "12+",
        "participants": {
            "min": null,
            "max": null
        },
        "price": "$89 (Adults)",
        "description": "Rotating catalog of hands-on media workshops covering cameras, podcasting, YouTube, and more.",
        "image": "/classes.jpg",
        "session_count": null,
        "session_length_hours": 3,
        "recurrence": "Saturdays",
        "recurring_time": {
            "start": "12:00",
            "end": "15:00",
            "timezone": "America/Los_Angeles"
        },
        "sessions": [],
        "enroll_url": "https://anc.apm.activecommunities.com/olyparksartsrec/activity/search?activity_select_param=2&activity_category_ids=13&activity_other_category_ids=25&viewMode=list",
        "note": "Catalog page is a JS-rendered ActiveCommunities app; individual workshop entries could not be scraped. See external_catalogs below for the reference link."
    },
    {
        "id": "tech-workshops-one-on-one",
        "title": "Tech Workshops (One-on-One)",
        "instructor": "TCMedia Staff",
        "location": "TCMedia Studio, Olympia, WA",
        "ages": null,
        "participants": {
            "min": null,
            "max": null
        },
        "price": null,
        "description": "Personalized one-on-one workshop, scheduled by calling or emailing TCMedia directly.",
        "image": "/classes.jpg",
        "session_count": null,
        "session_length_hours": null,
        "recurrence": "by appointment",
        "sessions": [],
        "contact_email": "info@tcmedia.org"
    }
];
// First 3 classes get a full-viewport hero treatment, the rest fill the grid below.
var heroClasses = classes.slice(0, 3);
var gridClasses = classes.slice(3);
var Upcoming = function () {
    return (React.createElement("div", { className: "w-full flex flex-col" },
        React.createElement("div", { className: "w-full xl:grid xl:grid-rows-2 xl:items-start relative" },
            React.createElement("aside", { className: "px-6 pb-10 xl:sticky xl:top-32 xl:self-start xl:px-6 xl:py-16 z-50" },
                React.createElement("div", { className: "text-tcgreen-dark text-7xl font-black font-['Montserrat_Alternates'] tracking-tighter" }, "Upcoming Classes")),
            React.createElement("div", null, heroClasses.map(function (item, index) { return (React.createElement(hero_1["default"], { key: index, item: item, index: index })); }))),
        React.createElement("section", { "aria-labelledby": "coming-soon-heading", className: "w-full min-h-screen snap-start px-4 py-12 md:py-16" },
            React.createElement("div", { className: "mx-auto w-full max-w-screen-2xl" },
                React.createElement("header", { className: "px-2 pb-10" },
                    React.createElement("h2", { id: "coming-soon-heading", className: "text-tcgreen-dark text-5xl md:text-7xl font-black font-['Montserrat_Alternates'] tracking-tighter" }, "Coming Soon")),
                React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" }, gridClasses.map(function (item, index) { return (React.createElement(card_1["default"], { key: item.id, item: item, index: index })); }))))));
};
exports["default"] = Upcoming;
