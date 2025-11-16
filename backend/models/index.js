const { Sequelize, DataTypes } = require("sequelize");
const dbConfig = require("../db.config.js");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool
});

// Importar modelos
const Pizza = require("./Pizza")(sequelize, DataTypes);
const User = require("./user")(sequelize, DataTypes);

module.exports = {
  sequelize,
  Pizza,
  User
};
