
// Las importaciones, express, auth controller y Middleware
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

// Para el registro del user, para el login y la ruta protegida de prueba solo accesible si el token es válido
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: 'Acceso permitido', user: req.user });
});

module.exports = router; // Exportamos el router para usarlo en el server.js
