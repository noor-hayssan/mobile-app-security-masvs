const express = require("express");
const { rateLimit } = require("express-rate-limit");
const app = express();
const index = require("./routes/index");

app.disable("x-powered-by");
app.use("/api", (req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});

const limiter = (windowMs, limit) => rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({
        enc_data: JSON.stringify({
            status: { code: 429, message: "Too many requests" },
            data: { message: "Please try again later" }
        })
    })
});

app.use("/api/user/login", limiter(60000, 5));
app.use("/api/user/register", limiter(900000, 5));
app.use(express.json({ limit: "100kb" }));
app.use("/api", index);

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const code = err.status === 400 ? 400 : err.status === 413 ? 413 : 500;
    res.status(code).json({
        enc_data: JSON.stringify({
            status: { code, message: "Request failed" },
            data: { message: "Request failed" }
        })
    });
});

module.exports = app;
