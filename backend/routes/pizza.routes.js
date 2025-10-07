module.exports = (app, Pizza) => {

  // Crear una nueva pizza
  app.post("/pizzas", async (req, res) => {
    try {
      const pizza = await Pizza.create(req.body);
      res.status(201).json(pizza);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Obtener todas las pizzas
  app.get("/pizzas", async (req, res) => {
    try {
      const pizzas = await Pizza.findAll();
      res.json(pizzas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Obtener pizza por id
  app.get("/pizzas/:id", async (req, res) => {
    try {
      const pizza = await Pizza.findByPk(req.params.id);
      if (pizza) res.json(pizza);
      else res.status(404).json({ message: "Pizza no encontrada" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Actualizar pizza por id
  app.put("/pizzas/:id", async (req, res) => {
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

  // Eliminar pizza por id
  app.delete("/pizzas/:id", async (req, res) => {
    try {
      const deleted = await Pizza.destroy({ where: { id: req.params.id } });
      if (deleted) res.json({ message: "Pizza eliminada" });
      else res.status(404).json({ message: "Pizza no encontrada" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
};
