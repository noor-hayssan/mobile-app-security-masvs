const test = require("node:test");
const assert = require("node:assert/strict");
const { encryptResponse, decryptRequest } = require("../middlewares/crypt");
const Response = require("../lib/Response");

test("Response preserves valid JSON data", () => {
    const response = new Response({ code: 200 }, { message: "Success" });
    assert.deepEqual(JSON.parse(encryptResponse(response).enc_data), {
        status: { code: 200 },
        data: { message: "Success" }
    });
});

test("Valid request reaches next middleware", () => {
    const req = { body: { enc_data: '{"amount":100}' } };
    let called = false;
    decryptRequest(req, {
        json: () => assert.fail("Unexpected rejection")
    }, () => { called = true; });
    assert.equal(called, true);
    assert.deepEqual(req.body, { amount: 100 });
});

for (const [name, body] of [
    ["Missing request body", undefined],
    ["Missing envelope", {}],
    ["Invalid JSON", { enc_data: "invalid" }],
    ["Invalid data type", { enc_data: "null" }]
]) {
    test(name + " is rejected", () => {
        let response;
        decryptRequest({ body }, {
            json: value => { response = value; }
        }, () => assert.fail("Unexpected acceptance"));
        const result = JSON.parse(response.enc_data);
        assert.equal(result.status.code, 400);
        assert.equal(result.data.message, "Invalid request");
    });
}
