const crypto = require("node:crypto");
const bcrypt = require("bcryptjs");
const db = require("../models");

async function seed() {
    const accounts = [
        { username: "demo_user01", account_number: 810001, is_admin: false },
        { username: "demo_user02", account_number: 810002, is_admin: false },
        { username: "demo_admin", account_number: 810003, is_admin: true }
    ];

    const credentials = [];

    await db.sequelize.transaction(async transaction => {
        if (await db.users.count({ transaction }) !== 0) {
            throw new Error("Database must be empty");
        }

        for (const account of accounts) {
            const password = crypto.randomBytes(18).toString("hex");

            await db.users.create({
                ...account,
                password: await bcrypt.hash(password, 12),
                balance: 10000,
                session_version: 0
            }, { transaction });

            credentials.push(`${account.username}=${password}`);
        }
    });

    process.stdout.write(credentials.join("\n") + "\n");
}

seed()
    .catch(() => {
        console.error("Demo account initialization failed.");
        process.exitCode = 1;
    })
    .finally(() => db.sequelize.close());
