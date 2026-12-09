const router = require("express").Router();
const Model = require("../../../models/index");
const Response = require("../../Response");
const statusCodes = require("../../statusCodes");
const { validateUserToken } = require("../../../middlewares/validateToken");
const { encryptResponse } = require("../../../middlewares/crypt");

router.post("/", validateUserToken, async (req, res) => {
    const r = new Response();
    try {
        const [updated] = await Model.users.update({
            session_version: Model.users.sequelize.literal("session_version + 1")
        }, { where: { account_number: req.account_number } });
        r.status = updated === 1 ? statusCodes.SUCCESS : statusCodes.NOT_AUTHORIZED;
        r.data = { message: updated === 1 ? "Session revoked" : "Not authorized" };
    } catch (err) {
        r.status = statusCodes.SERVER_ERROR;
        r.data = { message: "Request failed" };
    }
    return res.json(encryptResponse(r));
});

module.exports = router;
