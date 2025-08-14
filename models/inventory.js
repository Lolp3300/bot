const { DataTypes } = require('sequelize');
const sequelize = require('../utils/database');

const Inventory = sequelize.define('inventory', {
    userId: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true
    },
    items: {
        type: DataTypes.TEXT, // Stocke une liste d'IDs d'objets globaux
        allowNull: false,
        defaultValue: '[]'
    }
});

module.exports = Inventory;
