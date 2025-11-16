
// Se carga express, Sequeliza para la base de datos y su configuración
const express = require("express");
const { Sequelize, DataTypes } = require("sequelize");
const dbConfig = require("./db.config.js");
const app = express();

// Aquí para el Middleware para parsear JSON y formulario
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MySQL
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool
});

// Modelo Pizza
const Pizza = require("./models/Pizza")(sequelize, DataTypes);

// Sincronizar base de datos y tablas
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos exitosa");

    await sequelize.sync();
    console.log("Tablas sincronizadas");
  } catch (err) {
    console.error("Error al conectar o sincronizar:", err);
  }
})();

// Pasar la instancia de Pizza a las rutas
require("./routes/pizza.routes")(app, Pizza);

// Para saber que el backend está corriendo y nos envía un mensajito
app.get("/", (req, res) => {
  res.json({ message: "Welcome to pizza application." });
});

// Arrancamos el server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
