const { SlashCommandBuilder } = require('discord.js');
const { EmbedBuilder } = require('discord.js');
const Item = require('../models/item'); // Modèle des objets
const authorizedUserId = '1215402808665186377';

module.exports = {
    data: new SlashCommandBuilder()
        .setName('global-item')
        .setDescription('Gère les objets globaux')
        .addSubcommand(subcommand =>
            subcommand
                .setName('add')
                .setDescription('Ajoute un nouvel objet global')
                .addStringOption(option =>
                    option.setName('name')
                        .setDescription('Nom de l\'objet')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('description')
                        .setDescription('Description de l\'objet')
                        .setRequired(false)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('remove')
                .setDescription('Supprime un objet global par ID')
                .addIntegerOption(option =>
                    option.setName('id')
                        .setDescription('ID de l\'objet à supprimer')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('Liste tous les objets globaux')),
    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        if (subcommand === 'add') {
            if (interaction.user.id !== authorizedUserId) {
                return interaction.reply({
                    content: 'Vous n\'avez pas la permission d\'utiliser cette commande.',
                    ephemeral: true
                });
            }
            const name = interaction.options.getString('name');
            const description = interaction.options.getString('description') || 'Pas de description';

            const item = await Item.create({ name, description });

            const embed = new EmbedBuilder()
                .setColor('#00FF00')
                .setTitle('Objet ajouté')
                .setDescription(`**Nom** : ${item.name}\n**Description** : ${item.description}\n**ID** : ${item.id}`)
                .setTimestamp();

            return interaction.reply({ embeds: [embed] });
        }

        if (subcommand === 'remove') {
            if (interaction.user.id !== authorizedUserId) {
                return interaction.reply({
                    content: 'Vous n\'avez pas la permission d\'utiliser cette commande.',
                    ephemeral: true
                });
            }
            const id = interaction.options.getInteger('id');

            const item = await Item.findByPk(id);
            if (!item) {
                return interaction.reply({
                    content: `Aucun objet trouvé avec l'ID ${id}.`,
                    ephemeral: true
                });
            }

            await item.destroy();

            return interaction.reply(`L'objet avec l'ID **${id}** a été supprimé.`);
        }

        if (subcommand === 'list') {
            const items = await Item.findAll();

            if (items.length === 0) {
                return interaction.reply('Aucun objet global n\'est défini.');
            }

            const embed = new EmbedBuilder()
                .setColor('#0000FF')
                .setTitle('Liste des objets globaux')
                .setDescription(items.map(item => `**ID** : ${item.id}\n**Nom** : ${item.name}\n**Description** : ${item.description}`).join('\n\n'))
                .setTimestamp();

            return interaction.reply({ embeds: [embed] });
        }
    }
};
