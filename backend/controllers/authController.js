const bcrypt = require('bcrypt'); // Para encriptar
const jwt = require('jsonwebtoken'); //Para generar los tokens
const { User } = require('../models');
const { Op } = require('sequelize');  // Operadores de Sequelize para consultas
require('dotenv').config(); // Para leer variables de entorno desde el .env

// Configuraciones, nivel de encriptación, la clave del JWT y el tiempo de expiración del token
const saltRounds = 10;
const jwtSecret = process.env.JWT_SECRET || 'SuP3r_Cl4v3';
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';

// Creamos el user, validamos los campos obligatorios y comprobamos si el user ya existe
module.exports = {
  register: async (req, res) => {
    try {
      const { username, email, password } = req.body;
      if (!username || !email || !password)
        return res.status(400).json({ message: 'Campos requeridos' });
      
      const exists = await User.findOne({
        where: {
          [Op.or]: [
            { email },
            { username }
          ]
        }
      });

      if (exists) return res.status(409).json({ message: 'Usuario o email ya existe' });

      const hashed = await bcrypt.hash(password, saltRounds); // Encriptamos la contraseña antes de que se guarde
      const user = await User.create({ username, email, password: hashed });

      res.status(201).json({ id: user.id, username: user.username, email: user.email });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error creando usuario', error: err.message });
    }
  },

  // Login y validación del user, si todo es correcto devuelve un token
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password)
        return res.status(400).json({ message: 'Email y password requeridos' });

      const user = await User.findOne({ where: { email }});
      if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ message: 'Credenciales inválidas' });

      // Se crea el payload para incluirlo en el JWT y generamos el token
      const payload = { id: user.id, username: user.username, email: user.email };
      const token = jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });

      res.json({ token, user: payload });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error en login', error: err.message });
    }
  }
};
