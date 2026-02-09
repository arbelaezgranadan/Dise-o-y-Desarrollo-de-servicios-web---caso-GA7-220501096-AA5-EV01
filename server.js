const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());
// ✅ AÑADIR (sirve index.html, style.css, script.js)
app.use(express.static(__dirname));

/*
 REGISTRO DE USUARIO
*/
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({ message: "Datos incompletos" });
    }

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (err) => {
        if (err) {
            return res.json({ message: "El usuario ya existe" });
        }
        res.json({ message: "Registro exitoso" });
    });
});

/*
 LOGIN DE USUARIO
*/
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, results) => {
        if (results.length > 0) {
            res.json({ message: "Autenticación satisfactoria" });
        } else {
            res.json({ message: "Error en la autenticación" });
        }
    });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
