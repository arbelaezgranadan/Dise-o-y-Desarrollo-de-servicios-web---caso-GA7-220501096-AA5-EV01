// Importamos mysql
const mysql = require("mysql2");

// Creamos la conexión
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1094890122",
    database: "login_service"
});

// Conectamos
db.connect(err => {
    if (err) {
        console.error("Error de conexión a la BD:", err);
    } else {
        console.log("Conectado a la base de datos");
    }
});

module.exports = db;
