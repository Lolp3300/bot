const { SlashCommandBuilder, EmbedBuilder, PermissionsBitField } = require('discord.js');
const Inventory = require('../models/inventory'); // Modèle de l'inventaire
const Item = require('../models/item'); // Modèle des objets globaux

module.exports = {
    data: new SlashCommandBuilder()
        .setName('inventory')
        .setDescription('Gère votre inventaire')
        .addSubcommand(subcommand =>
            subcommand
                .setName('view')
                .setDescription('Affiche votre inventaire')
                .addUserOption(option =>
                    option.setName('target')
                        .setDescription('Utilisateur dont vous souhaitez voir l\'inventaire')))
        .addSubcommand(subcommand =>
            subcommand
                .setName('add')
                .setDescription('Ajoute un objet à l\'inventaire d\'un utilisateur')
                .addUserOption(option =>
                    option.setName('target')
                        .setDescription('Utilisateur à qui vous voulez ajouter un objet')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('item')
                        .setDescription('ID de l\'objet global à ajouter')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('remove')
                .setDescription('Supprime un objet de l\'inventaire d\'un utilisateur')
                .addUserOption(option =>
                    option.setName('target')
                        .setDescription('Utilisateur dont vous voulez supprimer un objet')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('item')
                        .setDescription('Nom de l\'objet à supprimer')
                        .setRequired(true))),
    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        // 📌 Voir l'inventaire
        if (subcommand === 'view') {
            const target = interaction.options.getUser('target') || interaction.user;
            const inventory = await Inventory.findByPk(target.id);

            if (!inventory || !inventory.items) {
                return interaction.reply(`${target.username} n'a aucun objet dans son inventaire.`);
            }

            const itemIds = JSON.parse(inventory.items);
            if (!Array.isArray(itemIds) || itemIds.length === 0) {
                return interaction.reply(`${target.username} n'a aucun objet dans son inventaire.`);
            }

            // Récupérer les objets en base de données
            const items = await Item.findAll({ where: { id: itemIds } });
            const itemNames = items.map(item => `- **${item.name}**: ${item.description || 'Pas de description'}`);

            const embed = new EmbedBuilder()
                .setColor('#00FF00')
                .setTitle(`Inventaire de ${target.username}`)
                .setDescription(itemNames.length > 0 ? itemNames.join('\n') : 'Aucun objet.')
                .setAuthor({ name: target.username, iconURL: target.displayAvatarURL({ dynamic: true }) })
                .setTimestamp();

            return interaction.reply({ embeds: [embed] });
        }

        // 📌 Ajouter un objet
        if (subcommand === 'add') {
            if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
                return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
            }

            const target = interaction.options.getUser('target');
            const itemId = interaction.options.getString('item');

            // Vérification de l'existence de l'objet
            const item = await Item.findByPk(itemId);
            if (!item) {
                return interaction.reply({ content: `L'objet avec l'ID "${itemId}" n'existe pas.`, ephemeral: true });
            }

            let inventory = await Inventory.findByPk(target.id);
            if (!inventory) {
                inventory = await Inventory.create({ userId: target.id, items: JSON.stringify([itemId]) });
            } else {
                const items = JSON.parse(inventory.items);
                if (!items.includes(itemId)) {
                    items.push(itemId);
                    inventory.items = JSON.stringify(items);
                    await inventory.save();
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#0000FF')
                .setTitle('Objet ajouté')
                .setDescription(`**${item.name}** a été ajouté à l'inventaire de ${target.username}`)
                .setTimestamp();

            return interaction.reply({ embeds: [embed] });
        }

        // 📌 Supprimer un objet
        if (subcommand === 'remove') {
            if (!interaction.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
                return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
            }

            const target = interaction.options.getUser('target');
            const itemName = interaction.options.getString('item');

            const inventory = await Inventory.findByPk(target.id);
            if (!inventory || !inventory.items) {
                return interaction.reply(`${target.username} n'a aucun objet.`);
            }

            const items = JSON.parse(inventory.items);

            // Trouver l'ID de l'objet correspondant au nom
            const item = await Item.findOne({ where: { name: itemName } });
            if (!item) {
                return interaction.reply(`L'objet "${itemName}" n'existe pas.`);
            }

            const itemIndex = items.indexOf(item.id);
            if (itemIndex === -1) {
                return interaction.reply(`${target.username} ne possède pas cet objet.`);
            }

            // Supprimer l'objet et mettre à jour la base de données
            items.splice(itemIndex, 1);
            inventory.items = JSON.stringify(items);
            await inventory.save();

            const embed = new EmbedBuilder()
                .setColor('#FF0000')
                .setTitle('Objet supprimé')
                .setDescription(`"${itemName}" a été retiré de l'inventaire de ${target.username}.`)
                .setTimestamp();

            return interaction.reply({ embeds: [embed] });
        }
    }
};

