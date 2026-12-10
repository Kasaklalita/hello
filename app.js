const express = require("express");
const os = require("os");
const app = express();
app.get("/", (req, res) => res.json({ status: "ok v3", host: os.hostname(), user: os.userInfo().username }));
module.exports = app;
// build changes
