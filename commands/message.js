const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('dm')
        .setDescription('Envoie un message privé à un utilisateur (admin uniquement)')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator) // Admin only
        .addUserOption(option =>
            option
                .setName('utilisateur')
                .setDescription('La personne à qui envoyer le DM')
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName('message')
                .setDescription('Le message à envoyer')
                .setRequired(true)
        ),

    async execute(interaction) {
        const user = interaction.options.getUser('utilisateur');
        const message = interaction.options.getString('message');

        try {
            await user.send(message);
            await interaction.reply({ content: `✅ DM envoyé à **${user.tag}**`, ephemeral: true });
        } catch (err) {
            console.error(err);
            await interaction.reply({ content: '⚠ Impossible d’envoyer le DM (DM désactivé ou utilisateur introuvable).', ephemeral: true });
        }
    }
};

