'use strict';

module.exports = (sequelize, DataTypes) => {
  const Pizza = sequelize.define('Pizza', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    size: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false
    }
  });

  return Pizza;
};
