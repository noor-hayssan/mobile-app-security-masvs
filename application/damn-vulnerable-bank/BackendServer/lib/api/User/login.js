const bcrypt = require("bcryptjs");
var express = require('express');
var router = express.Router();
var Model = require('../../../models/index');
var Response = require('../../Response');
var statusCodes = require('../../statusCodes');
var { encryptResponse, decryptRequest } = require("../../../middlewares/crypt");
const jwt = require("jsonwebtoken");

/**
 * Login route
 * This endpoint allows the user to login
 * @path                             - /api/user/login
 * @middleware                       - Checks admin authorization
 * @param username                   - Username to login
 * @param password                   - Password to login
 * @return                           - JWT token
 */
router.post('/', decryptRequest, (req, res) => {
    var r = new Response();
    let username = req.body.username;
    let password = req.body.password;
    
    Model.users.findOne({
        where: {
            username: username,
        }
    }).then((data) => {
        if(data && typeof password === "string" && Buffer.byteLength(password, "utf8") <= 72 && bcrypt.compareSync(password, data.password)) {
            const accessToken = jwt.sign({
                username: data.username,
                session_version: data.session_version,
                is_admin: data.is_admin
            }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "15m" });
            r.status = statusCodes.SUCCESS;
            r.data = {
                "accessToken": accessToken
            };
            return res.json(encryptResponse(r));
        } else {
            r.status = statusCodes.BAD_INPUT;
            r.data = {
                "message": "Incorrect username or password"
            }
            return res.json(encryptResponse(r));
        }
    }).catch((err) => {
        r.status = statusCodes.SERVER_ERROR;
        r.data = {
            "message": "Request failed"
        };
        return res.json(encryptResponse(r));
    });
});

module.exports = router;