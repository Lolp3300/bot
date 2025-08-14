const Guild = require('../models/guild');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'messageDelete',
    async execute(message) {
        if (!message.guild) return;

        const guildConfig = await Guild.findByPk(message.guild.id);
        if (!guildConfig || !guildConfig.logChannelId) return;

        const logChannel = message.guild.channels.cache.get(guildConfig.logChannelId);
        if (!logChannel) return;

        const embed = new EmbedBuilder()
            .setTitle('🗑 Message supprimé')
            .addFields(
                { name: '📍 Salon', value: `${message.channel?.name || 'Inconnu'}`, inline: true },
                { name: '👤 Auteur', value: `${message.author?.tag || 'Inconnu'}`, inline: true },
                { name: '💬 Contenu', value: `${message.content || '*Pièce jointe ou vide*'}` }
            )
            .setColor('Red')
            .setTimestamp()
            .setFooter({ text: `ID Auteur: ${message.author?.id || 'Inconnu'}` });

        // Si on a l'avatar de l'auteur, on le met en icône
        if (message.author?.displayAvatarURL()) {
            embed.setAuthor({
                name: message.author.tag,
                iconURL: message.author.displayAvatarURL()
            });
        }

        await logChannel.send({ embeds: [embed] });
    }
};
