const test = require("node:test");
const assert = require("node:assert/strict");

const modelPath = require.resolve("../models/index");
const jwtPath = require.resolve("jsonwebtoken");

let fixture;

require.cache[modelPath] = {
    id: modelPath,
    filename: modelPath,
    loaded: true,
    exports: {
        users: {
            findOne: async () => fixture.user
        }
    }
};

require.cache[jwtPath] = {
    id: jwtPath,
    filename: jwtPath,
    loaded: true,
    exports: {
        verify: (token, secret, options, callback) => {
            assert.deepEqual(options.algorithms, ["HS256"]);
            assert.equal(options.maxAge, "15m");
            callback(fixture.error || null, fixture.claims);
        }
    }
};

const {
    validateUserToken,
    validateAdminToken
} = require("../middlewares/validateToken");

const user = {
    account_number: 810001,
    session_version: 2,
    is_admin: false
};

const claims = {
    username: "fixture",
    session_version: 2
};

async function validate(middleware, scenario, expected) {
    fixture = scenario;
    const result = await new Promise(resolve => {
        const req = {
            headers: scenario.missing ? {} : {
                authorization: "Bearer synthetic-test"
            }
        };
        middleware(req, {
            json: value => resolve(
                JSON.parse(value.enc_data).status.code
            )
        }, () => resolve(200));
    });
    assert.equal(result, expected);
}

test("Current session accepted", async () => {
    await validate(validateUserToken, { user, claims }, 200);
});

test("Revoked session rejected", async () => {
    await validate(validateUserToken, {
        user: { ...user, session_version: 3 },
        claims
    }, 401);
});

test("Missing session rejected", async () => {
    await validate(validateUserToken, {
        missing: true
    }, 401);
});

test("Failed token verification rejected", async () => {
    await validate(validateUserToken, {
        error: new Error("Verification failed")
    }, 403);
});

test("Unknown user rejected", async () => {
    await validate(validateUserToken, {
        user: null, claims
    }, 401);
});

test("Non-admin access rejected", async () => {
    await validate(validateAdminToken, {
        user, claims
    }, 403);
});

test("Authorized admin accepted", async () => {
    await validate(validateAdminToken, {
        user: { ...user, is_admin: true },
        claims
    }, 200);
});
