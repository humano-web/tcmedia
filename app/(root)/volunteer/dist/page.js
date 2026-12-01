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
    title: "Volunteer"
};
var Volunteer = function () { return __awaiter(void 0, void 0, void 0, function () {
    var volunteerContent;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, site_content_1.getVolunteerContent()];
            case 1:
                volunteerContent = _a.sent();
                return [2 /*return*/, (React.createElement(React.Fragment, null,
                        React.createElement("div", null,
                            React.createElement(title_1["default"], { name: volunteerContent.title, description: volunteerContent.intro }),
                            React.createElement("div", { className: "w-full min-h-screen snap-start snap-always" },
                                React.createElement("div", { className: "pt-48 mx-20" },
                                    React.createElement("h2", { className: "w-1/2 text-7xl font-black mb-4 text-tcgreen-dark text-shadow-[-2px_2px_0_rgba(255,255,255,1),2px_2px_0_rgba(255,255,255,1),2px_-2px_0_rgba(255,255,255,1),-2px_-2px_0_rgba(255,255,255,1)] tracking-tight leading-15" }, volunteerContent.subtitle),
                                    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" }, volunteerContent.opportunities.map(function (opportunity) { return (React.createElement("div", { className: "h-full bg-tcgreen border-4 border-tcgreen-dark p-4 rounded-2xl long-shadow-dark-green", key: opportunity.title },
                                        React.createElement("h3", { className: "text-4xl font-extrabold mb-2 tracking-tighter text-tcgreen-dark" }, opportunity.title),
                                        React.createElement("p", { className: "text-xl mb-2 font-medium leading-tight" }, opportunity.description),
                                        React.createElement("ul", { className: "list-none " }, opportunity.details.map(function (detail, index) { return (React.createElement("li", { className: "py-2 px-6 rounded-full bg-tcgreen-dark text-tcgreen-light mb-1", key: index }, detail)); })))); }))),
                                React.createElement("div", { className: "py-8 text-center" },
                                    React.createElement("h3", { className: "text-4xl font-extrabold mb-4 tracking-tighter text-tcgreen-dark" }, "Steps to Volunteer"),
                                    React.createElement("ol", { className: "list-decimal list-inside text-xl font-medium leading-tight" }, volunteerContent.steps.map(function (step, index) { return (React.createElement("li", { key: index }, step)); })))),
                            React.createElement(footer_1["default"], null))))];
        }
    });
}); };
exports["default"] = Volunteer;
