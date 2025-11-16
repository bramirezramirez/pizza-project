const express = require('express');
const cors = require('cors');
const { sequelize, Pizza, User } = require('./models'); // Importo los modelos Pizza y User desde su ruta y sequelize
const app = express();

app.use(cors()); // Los CORS para recibir JSON en las peticiones
app.use(express.json());

// Aquí la conexión y sincronización con la base de datos
(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión correcta a MySQL');

    await sequelize.sync({ alter: true });
    console.log('Tablas sincronizadas (Pizza y User)');
  } catch (err) {
    console.error('Error conectando o sincronizando:', err);
  }
})();

// Las rutas de autenticación, que las montamos todas ya bajo /auth
const authRoutes = require('./routes/auth.routes');
app.use('/auth', authRoutes); 

// CRUD de Pizzas
// Lista de Pizzas
app.get('/pizzas', async (req, res) => {
  const pizzas = await Pizza.findAll();
  res.json(pizzas);
});

// Crear Pizza
app.post('/pizzas', async (req, res) => {
  const pizza = await Pizza.create(req.body);
  res.status(201).json(pizza);
});

// Modificar Pizza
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

// Borrar Pizza
app.delete('/pizzas/:id', async (req, res) => {
  try {
    const deleted = await Pizza.destroy({ where: { id: req.params.id } });
    if (deleted) res.json({ message: "Pizza eliminada" });
    else res.status(404).json({ message: "Pizza no encontrada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Aquí inicio el server en el puerto 8080
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
