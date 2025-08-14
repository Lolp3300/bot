const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Guild = require('../models/guild');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('logsetup')
        .setDescription('Définit le salon pour les logs de messages supprimés/modifiés')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(option =>
            option
                .setName('salon')
                .setDescription('Salon pour les logs')
                .setRequired(true)
        ),

    async execute(interaction) {
        const channel = interaction.options.getChannel('salon');

        // Mets à jour ou crée la config du serveur
        await Guild.upsert({
            id: interaction.guild.id,
            logChannelId: channel.id
        });

        await interaction.reply({ content: `✅ Salon de logs défini : ${channel}`, ephemeral: true });
    }
};
