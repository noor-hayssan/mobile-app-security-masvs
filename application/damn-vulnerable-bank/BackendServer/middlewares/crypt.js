const Response = require("../lib/Response");
const statusCodes = require("../lib/statusCodes");

const encryptResponse = (input) => ({ enc_data: input.toString() });

const decryptRequest = (req, res, next) => {
    try {
        if (!req.body || typeof req.body.enc_data !== "string") throw new Error("Invalid request");
        const data = JSON.parse(req.body.enc_data);
        if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid request");
        req.body = data;
        return next();
    } catch (err) {
        const r = new Response();
        r.status = statusCodes.BAD_INPUT;
        r.data = { message: "Invalid request" };
        return res.json(encryptResponse(r));
    }
};

module.exports = { encryptResponse, decryptRequest };
