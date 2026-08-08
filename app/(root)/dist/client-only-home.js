"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var home_client_1 = require("./home-client");
function ClientOnlyHome() {
    var _a = react_1.useState(false), mounted = _a[0], setMounted = _a[1];
    react_1.useEffect(function () {
        setMounted(true);
    }, []);
    return (React.createElement(React.Fragment, null, mounted && React.createElement(home_client_1["default"], null)));
}
exports["default"] = ClientOnlyHome;
