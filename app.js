const express = require("express");
const db = require("./database");

const app = express();

app.use(express.json());

app.get("/equipamentos", async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM equipamentos");
        res.json(resultado.rows);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

app.post("/equipamentos", async (req, res) => {
    try {
        const { nome, modelo, status } = req.body;

        const resultado = await db.query(
            "INSERT INTO equipamentos (nome, modelo, status) VALUES ($1, $2, $3) RETURNING *",
            [nome, modelo, status]
        );

        res.json(resultado.rows[0]);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

module.exports = app;
