const Model = require("../models/index");
const Response = require('../lib/Response');
const statusCodes = require("../lib/statusCodes");
const jwt = require("jsonwebtoken");
var { encryptResponse } = require("../middlewares/crypt");

/**
 * User token validation middleware
 * This middleware validates user JWT token, extracts the associated
 * account number of user and adds it to the request object
 * @header authorization             - JWT token
 * @return                           - Calls the next function on success
 */
const validateUserToken = function(req, res, next) {
  var r = new Response();

  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (token == null) {
      r.status = statusCodes.NOT_AUTHORIZED;
      r.data = {
        "message": "Not authorized"
      }
      return res.json(encryptResponse(r));
  }

  jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"], maxAge: "15m" }, (err, data) => {
      if (err) {
          r.status = statusCodes.FORBIDDEN;
          r.data = {
              "message": "Request failed"
          }
          return res.json(encryptResponse(r));
      }
      
      Model.users.findOne({
          where: {
              username: data.username
          },
          attributes: ["account_number", "session_version"]
      }).then((user) => {
          if (!user || !Number.isInteger(data.session_version) || data.session_version !== user.session_version) { r.status = statusCodes.NOT_AUTHORIZED; r.data = { message: "Not authorized" }; return res.json(encryptResponse(r)); }
          req.account_number = user.account_number;
          next();
      }).catch((err) => {
        r.status = statusCodes.SERVER_ERROR;
        r.data = {
            "message": "Request failed"
        };
        return res.json(encryptResponse(r));
    });
  });
};

/**
 * Admin token validation middleware
 * This middleware validates admin JWT token, extracts the associated
 * account number of admin and adds it to the request object along with
 * is_admin flag
 * @header authorization             - JWT token
 * @return                           - Calls the next function on success
 */
const validateAdminToken = function(req, res, next) {
    var r = new Response();
  
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
  
    if (token == null) {
        r.status = statusCodes.NOT_AUTHORIZED;
        r.data = {
            "message": "Not authorized"
        }
        return res.json(encryptResponse(r));
    }
  
    jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"], maxAge: "15m" }, (err, data) => {
        if (err) {
            r.status = statusCodes.FORBIDDEN;
            r.data = {
                "message": "Request failed"
            }
            return res.json(encryptResponse(r));
        }
        
        Model.users.findOne({
            where: {
                username: data.username
            },
            attributes: ["account_number", "is_admin", "session_version"]
        }).then((user) => {
          if (!user || !Number.isInteger(data.session_version) || data.session_version !== user.session_version) { r.status = statusCodes.NOT_AUTHORIZED; r.data = { message: "Not authorized" }; return res.json(encryptResponse(r)); }
            req.account_number = user.account_number;
            if (!user.is_admin) {
                r.status = statusCodes.FORBIDDEN;
                r.data = {
                    "message": "Exclusive endpoint for admins only"
                };
                return res.json(encryptResponse(r));
            } else {
                next();
            }
        }).catch((err) => {
            r.status = statusCodes.SERVER_ERROR;
            r.data = {
                "message": "Request failed"
            };
            return res.json(encryptResponse(r));
        });
    });
};

module.exports =  {
    validateUserToken,
    validateAdminToken
}
