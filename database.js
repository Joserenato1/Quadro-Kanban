const { Pool } = require("pg");

const db = new Pool({
    user: "postgres",
    password: "senai",
    host: "localhost",
    port: 5432,
    database: "Projeto industria"
});

module.exports = db;
