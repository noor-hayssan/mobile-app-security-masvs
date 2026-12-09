const bcrypt = require("bcryptjs");
const { randomInt } = require("node:crypto");
var express = require('express');
var router = express.Router();
var Model = require('../../../models/index');
var Response = require('../../Response');
var statusCodes = require('../../statusCodes');
var { encryptResponse, decryptRequest } = require("../../../middlewares/crypt");

/**
 * Registration route
 * This endpoint allows the user to register
 * Additionally this also creates a new account for this user
 * @path                             - /api/user/register
 * @middleware                       - Checks admin authorization
 * @param username                   - Username to login
 * @param password                   - Password to login
 * @return                           - Status
 */
router.post('/', decryptRequest, (req, res) => {
    var r = new Response();
    let username = req.body.username;
    let password = req.body.password;
    if (typeof username !== "string" || username.trim().length === 0 || username.length > 100 || typeof password !== "string" || password.length < 8 || Buffer.byteLength(password, "utf8") > 72) { r.status = statusCodes.BAD_INPUT; r.data = { message: "Invalid credentials" }; return res.json(encryptResponse(r)); }
    let account_number = randomInt(100000, 1000000);
    
    Model.users.findAll({
        where: {
            username: username
        }
    }).then((data) => {
        if(data == "") {
            Model.users.findOne({
                where: { account_number: account_number }
            }).then((data) => {
                // Regenerates new account number if account number exists
                if(data) {
                    account_number = randomInt(100000, 1000000);
                }

                Model.users.create({
                    username: username,
                    password: bcrypt.hashSync(password, 12),
                    account_number: account_number
                }).then(() => {
                    r.status = statusCodes.SUCCESS;
                    r.data = {
                        "message": "Sucess"
                    }
                    res.json(encryptResponse(r));
                }).catch((err) => {
                    r.status = statusCodes.SERVER_ERROR;
                    r.data = {
                        "message": "Request failed"
                    };
                    res.json(encryptResponse(r));
                });
            });
        } else {
            r.status = statusCodes.BAD_INPUT;
            r.data = {
                "message": "Username already taken"
            };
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