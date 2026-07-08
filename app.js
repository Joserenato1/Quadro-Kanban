const express = require("express");
const db = require("./database");

const app = express();

app.use(express.json());

app.get("/equipamentos", async (req, res) => {
    const resultado = await db.query("SELECT * FROM equipamentos");
    res.json(resultado.rows);
});

app.post("/equipamentos", async (req, res) => {
    const { nome, modelo, status } = req.body;

    const resultado = await db.query(
        "INSERT INTO equipamentos (nome, modelo, status) VALUES ($1, $2, $3) RETURNING *",
        [nome, modelo, status]
    );

    res.json(resultado.rows[0]);
});

module.exports = app;
app.get("/equipamentos", async (req, res) => {
    const resultado = await db.query("SELECT * FROM equipamentos");
    res.json(resultado.rows);
});