"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var react_dom_1 = require("react-dom");
var framer_motion_1 = require("framer-motion");
var formatSessionDate = function (iso) {
    return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};
var Hero = function (_a) {
    var _b, _c, _d, _e, _f, _g;
    var item = _a.item, index = _a.index;
    var _h = react_1.useState(false), expanded = _h[0], setExpanded = _h[1];
    var _j = react_1.useState(null), portalContainer = _j[0], setPortalContainer = _j[1];
    var firstSession = (_b = item.sessions) === null || _b === void 0 ? void 0 : _b[0];
    var sessionDate = firstSession ? new Date(firstSession.start) : null;
    var month = (sessionDate === null || sessionDate === void 0 ? void 0 : sessionDate.toLocaleDateString('en-US', { month: 'short' })) || 'TBD';
    var day = (sessionDate === null || sessionDate === void 0 ? void 0 : sessionDate.getDate().toString()) || 'TBD';
    var time = sessionDate ? sessionDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : 'TBD';
    var layoutId = "" + index;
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
    return (React.createElement("section", { className: "w-full min-h-screen flex items-end justify-start px-6 py-16 snap-start snap-always  overflow-hidden relative z-0" },
        React.createElement(framer_motion_1.motion.div, { className: "hidden md:block absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-40", style: { backgroundImage: "url(" + item.image + ")", backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundAttachment: 'fixed', backgroundSize: 'cover' } }),
        !expanded && (React.createElement(framer_motion_1.motion.div, { layoutId: layoutId, initial: { opacity: 0, y: -50 }, whileInView: { opacity: 1, y: 0 }, whileHover: { scale: 1.02 }, whileTap: { scale: 0.99 }, transition: { duration: 0.6 }, viewport: { amount: 0.5, once: true }, onClick: function () { return setExpanded(true); }, className: "w-1/2 h-full bg-tcgreen rounded-3xl border-6 border-tcgreen-dark long-shadow-dark-green flex flex-rows items-stretch overflow-hidden z-10 cursor-pointer" },
            React.createElement("div", { className: "md:w-56 px-8 py-10 bg-tcgreen-dark flex flex-col justify-center items-center gap-6 shrink-0" },
                React.createElement("div", { className: "flex flex-col items-center" },
                    React.createElement("div", { className: "text-center text-tcgreen text-4xl md:text-5xl font-bold font-['Montserrat']" }, month === 'TBD' ? '' : month),
                    React.createElement("div", { className: "text-center text-tcgreen text-7xl md:text-8xl font-black font-['Montserrat']" }, day)),
                React.createElement("div", { className: "text-center text-tcgreen text-lg font-semibold font-['Montserrat']" }, time === 'TBD' ? '' : time)),
            React.createElement("div", { className: "flex-1 px-8 py-10 md:px-12 flex flex-col justify-center items-start gap-8" },
                React.createElement("div", { className: "flex flex-col items-start gap-2" },
                    React.createElement("div", { className: "text-tcgreen-dark text-4xl md:text-5xl font-bold font-['Montserrat'] leading-12" }, item.title),
                    React.createElement("div", { className: "text-tcgreen-dark text-base md:text-lg font-normal font-['Geist'] leading-6" }, item.description)),
                React.createElement("div", { className: "flex justify-start items-start gap-10" },
                    React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Price"),
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-2xl font-bold font-['Montserrat']" }, item.price)),
                    React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Sessions"),
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-2xl font-bold font-['Montserrat']" }, item.session_count)),
                    React.createElement("div", { className: "flex flex-col justify-center items-center gap-0.5" },
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']" }, "Level"),
                        React.createElement("div", { className: "text-center text-tcgreen-dark text-2xl font-bold font-['Montserrat']" }, item.ages)))))),
        portalContainer && react_dom_1.createPortal(React.createElement(framer_motion_1.AnimatePresence, null, expanded && (React.createElement(framer_motion_1.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: function (e) {
                if (e.target === e.currentTarget)
                    setExpanded(false);
            }, className: "fixed inset-0 z-50 flex items-end justify-start bg-black/60 backdrop-blur-sm p-6 overflow-y-auto" },
            React.createElement("button", { type: "button", onClick: function () { return setExpanded(false); }, "aria-label": "Close details", className: "fixed top-1/3 right-32 z-80 w-10 h-10 flex items-center justify-center rounded-full bg-tcgreen-dark text-tcgreen text-2xl font-bold font-['Montserrat'] hover:opacity-80 hover:cursor-pointer" }, "\u00D7"),
            React.createElement(framer_motion_1.motion.div, { layoutId: layoutId, className: "relative bg-tcgreen rounded-3xl border-6 border-tcgreen-dark long-shadow-dark-green flex flex-col md:flex-row overflow-hidden w-full max-w-5xl max-h-[90vh] overflow-y-auto" },
                React.createElement("div", { className: "md:w-56 px-8 py-10 bg-tcgreen-dark flex flex-row md:flex-col justify-between md:justify-center items-center gap-6 shrink-0" },
                    React.createElement("div", { className: "flex flex-col items-center" },
                        React.createElement("div", { className: "text-center text-tcgreen text-6xl font-bold font-['Montserrat']" }, month === 'TBD' ? '' : month),
                        React.createElement("div", { className: "text-center text-tcgreen text-9xl font-black font-['Montserrat']" }, day)),
                    React.createElement("div", { className: "text-center text-tcgreen text-4xl font-semibold font-['Montserrat']" }, time === 'TBD' ? '' : time)),
                React.createElement("div", { className: "flex-1 px-8 py-10 md:px-12 flex flex-col justify-start items-start gap-6" },
                    React.createElement("div", { className: "flex flex-col items-start gap-1" },
                        React.createElement("div", { className: "text-tcgreen-dark text-2xl md:text-3xl font-bold font-['Montserrat'] leading-9" }, item.title),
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
exports["default"] = Hero;
