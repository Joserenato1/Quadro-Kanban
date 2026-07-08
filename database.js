const { Pool } = require("pg");

const db = new Pool({
    user: "postgres",
    password: "SUA_SENHA",
    host: "localhost",
    port: 5432,
    database: "NOME_DO_SEU_BANCO"
});

module.exports = db;