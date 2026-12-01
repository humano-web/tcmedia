"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var react_dom_1 = require("react-dom");
var image_1 = require("next/image");
var framer_motion_1 = require("framer-motion");
var formatSessionDate = function (iso) {
    return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};
var Card = function (_a) {
    var _b, _c, _d, _e, _f, _g;
    var item = _a.item, index = _a.index;
    var _h = react_1.useState(false), expanded = _h[0], setExpanded = _h[1];
    var _j = react_1.useState(null), portalContainer = _j[0], setPortalContainer = _j[1];
    var firstSession = (_b = item.sessions) === null || _b === void 0 ? void 0 : _b[0];
    var sessionDate = firstSession ? new Date(firstSession.start) : null;
    var month = (sessionDate === null || sessionDate === void 0 ? void 0 : sessionDate.toLocaleDateString('en-US', { month: 'short' })) || 'TBD';
    var day = (sessionDate === null || sessionDate === void 0 ? void 0 : sessionDate.getDate().toString()) || 'TBD';
    var time = sessionDate ? sessionDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : 'TBD';
    var layoutId = "class-card-" + item.id;
    react_1.useEffect(function () {
        setPortalContainer(document.body);
    }, []);
    // Close on Escape and lock body scroll while the expanded view is open.
    react_1.useEffect(function () {
        if (!expanded)
            return;
        var onKeyDown = function (e) {
            if (e.key === 'Escape')
                setExpanded(false);
        };
        document.addEventListener('keydown', onKeyDown);
        var originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return function () {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = originalOverflow;
        };
    }, [expanded]);
    return (React.createElement(React.Fragment, null,
        !expanded && (React.createElement(framer_motion_1.motion.div, { layoutId: layoutId, initial: { opacity: 0, scale: 0.9 }, whileInView: { opacity: 1, scale: 1 }, whileHover: { scale: 1.03 }, whileTap: { scale: 0.98 }, transition: { duration: 0.4, delay: index * 0.05 }, viewport: { amount: 0.4, once: true }, onClick: function () { return setExpanded(true); }, className: "bg-tcgreen rounded-xl border-4 border-tcgreen-dark long-shadow-dark-green flex flex-col overflow-hidden h-fit cursor-pointer" },
            React.createElement("div", { className: "relative aspect-video w-full shrink-0 overflow-hidden border-b-4 border-tcgreen-dark" },
                React.createElement(image_1["default"], { src: item.image, alt: item.title + " class in session", fill: true, sizes: "(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw", className: "object-cover", preload: true })),
            React.createElement("div", { className: "px-6 py-4 bg-tcgreen-dark flex flex-row md:flex-col justify-between md:justify-center items-center gap-4" },
                React.createElement("div", { className: "flex flex-col items-center" },
                    React.createElement("div", { className: "text-center text-tcgreen text-2xl font-bold font-['Montserrat']" }, month === 'TBD' ? '' : month),
                    React.createElement("div", { className: "text-center text-tcgreen text-4xl font-black font-['Montserrat']" }, day)),
                React.createElement("div", { className: "text-center text-tcgreen text-sm font-semibold font-['Montserrat']" }, time === 'TBD' ? '' : time)),
            React.createElement("div", { className: "flex-1 px-6 py-4 flex flex-col justify-start items-start gap-4" },
                React.createElement("div", { className: "flex flex-col items-start gap-1" },
                    React.createElement("div", { className: "text-tcgreen-dark text-xl font-bold font-['Montserrat'] leading-7" }, item.title),
                    React.createElement("div", { className: "text-tcgreen-dark text-sm font-normal font-['Geist']" }, item.description)),
                React.createElement("div", { className: "flex justify-start items-start gap-6" },
                    React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Price"),
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" }, item.price)),
                    React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Sessions"),
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" }, item.session_count)),
                    React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Level"),
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" }, item.ages)))))),
        portalContainer && react_dom_1.createPortal(React.createElement(framer_motion_1.AnimatePresence, null, expanded && (React.createElement(framer_motion_1.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: function () { return setExpanded(false); }, className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto" },
            React.createElement(framer_motion_1.motion.div, { layoutId: layoutId, onClick: function (e) { return e.stopPropagation(); }, className: "bg-tcgreen rounded-xl border-4 border-tcgreen-dark long-shadow-dark-green flex flex-col overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto" },
                React.createElement("div", { className: "relative aspect-video w-full shrink-0 overflow-hidden border-b-4 border-tcgreen-dark" },
                    React.createElement(image_1["default"], { src: item.image, alt: item.title + " class in session", fill: true, sizes: "(min-width: 1280px) 50vw, 100vw", className: "object-cover", preload: true }),
                    React.createElement("button", { type: "button", onClick: function () { return setExpanded(false); }, "aria-label": "Close details", className: "absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-tcgreen-dark text-tcgreen text-xl font-bold font-['Montserrat'] hover:opacity-80" }, "\u00D7")),
                React.createElement("div", { className: "px-6 py-4 bg-tcgreen-dark flex flex-row md:flex-col justify-between md:justify-center items-center gap-4" },
                    React.createElement("div", { className: "flex flex-col items-center" },
                        React.createElement("div", { className: "text-center text-tcgreen text-2xl font-bold font-['Montserrat']" }, month === 'TBD' ? '' : month),
                        React.createElement("div", { className: "text-center text-tcgreen text-4xl font-black font-['Montserrat']" }, day)),
                    React.createElement("div", { className: "text-center text-tcgreen text-sm font-semibold font-['Montserrat']" }, time === 'TBD' ? '' : time)),
                React.createElement("div", { className: "flex-1 px-6 py-6 flex flex-col justify-start items-start gap-6" },
                    React.createElement("div", { className: "flex flex-col items-start gap-1" },
                        React.createElement("div", { className: "text-tcgreen-dark text-2xl font-bold font-['Montserrat'] leading-7" }, item.title),
                        React.createElement("div", { className: "text-tcgreen-dark text-base font-normal font-['Geist']" }, item.description)),
                    React.createElement("div", { className: "flex flex-wrap justify-start items-start gap-6" },
                        React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Price"),
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" }, item.price)),
                        React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Sessions"),
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" }, item.session_count)),
                        React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Level"),
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" }, item.ages)),
                        item.session_length_hours && (React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Duration"),
                            React.createElement("div", { className: "text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']" },
                                item.session_length_hours,
                                "h")))),
                    React.createElement("div", { className: "w-full grid grid-cols-1 sm:grid-cols-2 gap-4" },
                        item.instructor && (React.createElement("div", null,
                            React.createElement("div", { className: "text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Instructor"),
                            React.createElement("div", { className: "text-tcgreen-dark text-base font-bold font-['Montserrat']" }, item.instructor))),
                        item.location && (React.createElement("div", null,
                            React.createElement("div", { className: "text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Location"),
                            React.createElement("div", { className: "text-tcgreen-dark text-base font-bold font-['Montserrat']" }, item.location))),
                        item.recurrence && (React.createElement("div", null,
                            React.createElement("div", { className: "text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Recurrence"),
                            React.createElement("div", { className: "text-tcgreen-dark text-base font-bold font-['Montserrat']" }, item.recurrence))),
                        (((_c = item.participants) === null || _c === void 0 ? void 0 : _c.min) || ((_d = item.participants) === null || _d === void 0 ? void 0 : _d.max)) && (React.createElement("div", null,
                            React.createElement("div", { className: "text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Class Size"),
                            React.createElement("div", { className: "text-tcgreen-dark text-base font-bold font-['Montserrat']" }, (_e = item.participants.min) !== null && _e !== void 0 ? _e : '—',
                                " - ", (_f = item.participants.max) !== null && _f !== void 0 ? _f : '—',
                                " students")))),
                    ((_g = item.sessions) === null || _g === void 0 ? void 0 : _g.length) > 0 && (React.createElement("div", { className: "w-full" },
                        React.createElement("div", { className: "text-tcgreen-dark text-sm font-medium font-['Montserrat'] mb-1" }, "All Sessions"),
                        React.createElement("ul", { className: "flex flex-wrap gap-2" }, item.sessions.map(function (s) { return (React.createElement("li", { key: s.date, className: "px-3 py-1 rounded-full bg-tcgreen-dark/10 border border-tcgreen-dark text-tcgreen-dark text-xs font-semibold font-['Montserrat']" }, formatSessionDate(s.start))); })))),
                    item.note && (React.createElement("div", { className: "w-full text-tcgreen-dark text-sm font-normal font-['Geist'] italic" }, item.note)),
                    React.createElement("div", { className: "w-full flex flex-wrap items-center gap-4 pt-2" },
                        item.enroll_url && (React.createElement("a", { href: item.enroll_url, target: "_blank", rel: "noopener noreferrer", className: "px-5 py-2 rounded-full bg-tcgreen-dark text-tcgreen text-sm font-bold font-['Montserrat'] hover:opacity-80" }, "Enroll Now")),
                        item.contact_email && (React.createElement("a", { href: "mailto:" + item.contact_email, className: "text-tcgreen-dark text-sm font-medium font-['Montserrat'] underline" }, item.contact_email)))))))), portalContainer)));
};
exports["default"] = Card;
