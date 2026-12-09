const express = require("express");
const PDFDocument = require("pdfkit");
const router = express.Router();
const Model = require("../../../models/index");
const Response = require("../../Response");
const statusCodes = require("../../statusCodes");
const { validateUserToken } = require("../../../middlewares/validateToken");
const { Op } = require("sequelize");
const { encryptResponse } = require("../../../middlewares/crypt");

router.post("/", validateUserToken, async (req, res) => {
    const r = new Response();
    try {
        const account = req.account_number;
        const user = await Model.users.findOne({ where: { account_number: account }, attributes: ["balance", "account_number", "username"] });
        if (!user) {
            r.status = statusCodes.NOT_AUTHORIZED;
            r.data = { message: "Not authorized" };
            return res.json(encryptResponse(r));
        }
        const transactions = await Model.transactions.findAll({ where: { [Op.or]: [{ from_account: account }, { to_account: account }] }, attributes: ["from_account", "to_account", "amount"] });
        const buffer = await new Promise((resolve, reject) => {
            const doc = new PDFDocument({ size: "A4", margin: 40 });
            const chunks = [];
            doc.on("data", chunk => chunks.push(chunk));
            doc.on("end", () => resolve(Buffer.concat(chunks)));
            doc.on("error", reject);
            doc.fontSize(20).text("DVBank - Transaction statement");
            doc.moveDown().fontSize(12).text("Account: " + user.account_number);
            doc.text("Customer: " + user.username);
            doc.text("Balance: " + user.balance);
            doc.moveDown();
            transactions.forEach(t => doc.text("From: " + t.from_account + " | To: " + t.to_account + " | Amount: " + t.amount));
            doc.end();
        });
        r.status = statusCodes.SUCCESS;
        r.data = buffer.toString("base64");
        return res.json(encryptResponse(r));
    } catch (error) {
        r.status = statusCodes.SERVER_ERROR;
        r.data = { message: "Unable to generate statement" };
        return res.json(encryptResponse(r));
    }
});

module.exports = router;
