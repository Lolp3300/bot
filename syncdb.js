const sequelize = require('./utils/database');
const Inventory = require('./models/inventory');
const Guild = require('./models/guild');
const Item = require('./models/item');

sequelize.sync({ alter: true }).then(() => {
    console.log('La base de données est synchronisée.');
});
