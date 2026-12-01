"use strict";
exports.__esModule = true;
function PageLoading() {
    return (React.createElement("div", { className: "fixed bottom-5 right-5 z-30 flex items-center gap-3 border-2 border-tcteal-dark bg-tcteal-light px-4 py-3 text-tcteal-dark shadow-[5px_5px_0_var(--color-tcgreen)] dark:border-tcgreen dark:bg-tcteal-dark dark:text-tcteal-light", role: "status", "aria-label": "Loading page" },
        React.createElement("div", { className: "size-5 animate-spin rounded-full border-2 border-current/25 border-t-current" }),
        React.createElement("p", { className: "text-sm font-bold" }, "Loading")));
}
exports["default"] = PageLoading;
