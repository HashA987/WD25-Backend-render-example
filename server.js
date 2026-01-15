"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var cors_1 = require("cors");
var morgan_1 = require("morgan");
var app = (0, express_1.default)();
var PORT = 3001;
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
}));
if (process.env.NODE_ENV === "development") {
    app.use((0, morgan_1.default)("dev"));
}
app.get("/", function (req, res) {
    res.send("Hello, World!");
});
app.get("/message", function (req, res) {
    res.json({ message: "This is a message from the server." });
});
app.listen(PORT, function () {
    console.log("Server is running at http://localhost:".concat(PORT));
});
