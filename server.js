const express = require("express");
const os = require("os");
const app = express();
app.get("/", (req, res) => res.json({ status: "ok", host: os.hostname(), user: os.userInfo().username }));
app.listen(3000, () => console.log("listening on 3000"));
