const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
const dbConfig = require('./db.config');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MySQL
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool
});

// Modelo Pizza
const Pizza = sequelize.define('Pizza', {
  name: DataTypes.STRING,
  size: DataTypes.STRING,
  price: DataTypes.FLOAT
});

// Conexión y sincronización
sequelize.authenticate()
  .then(() => console.log('Conexión correcta a MySQL'))
  .catch(err => console.error('No se pudo conectar:', err));

sequelize.sync()
  .then(() => console.log('Tablas sincronizadas'));

// RUTAS CRUD

// GET todas las pizzas
app.get('/pizzas', async (req, res) => {
  const pizzas = await Pizza.findAll();
  res.json(pizzas);
});

// POST nueva pizza
app.post('/pizzas', async (req, res) => {
  const pizza = await Pizza.create(req.body);
  res.status(201).json(pizza);
});

// PUT actualizar pizza
app.put('/pizzas/:id', async (req, res) => {
  try {
    const [updated] = await Pizza.update(req.body, { where: { id: req.params.id } });
    if (updated) {
      const updatedPizza = await Pizza.findByPk(req.params.id);
      res.json(updatedPizza);
    } else {
      res.status(404).json({ message: "Pizza no encontrada" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE eliminar pizza
app.delete('/pizzas/:id', async (req, res) => {
  try {
    const deleted = await Pizza.destroy({ where: { id: req.params.id } });
    if (deleted) res.json({ message: "Pizza eliminada" });
    else res.status(404).json({ message: "Pizza no encontrada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUERTO
app.listen(8080, () => console.log('Servidor corriendo en http://localhost:8080'));
