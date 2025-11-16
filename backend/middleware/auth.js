
// Llamamos a JWT para verificar tokens
const jwt = require('jsonwebtoken');
require('dotenv').config();
const jwtSecret = process.env.JWT_SECRET || 'SuP3r_Cl4v3';

// El Middleware para proteger las rutas
module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });

  // Formato Bearer para la cabecera
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer')
    return res.status(401).json({ message: 'Formato inválido' });

  const token = parts[1]; // Aquí se extrae el token
  // Aqui se verifica que el token sea válido y no haya expirado
  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido o expirado', error: err.message });
  }
};
