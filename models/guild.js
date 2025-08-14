const Sequelize = require('sequelize');
const sequelize = require('../utils/database');

const Guild = sequelize.define('guild', {
    id: {
        type: Sequelize.STRING,
        primaryKey: true
    },
    welcomechannelId: {
        type: Sequelize.STRING,
        allowNull: true
    },
    welcomeRoleId: {
        type: Sequelize.STRING,
        allowNull: true
    },
    logChannelId: { // 📌 Nouveau champ pour logs
        type: Sequelize.STRING,
        allowNull: true
    }
});

module.exports = Guild;
