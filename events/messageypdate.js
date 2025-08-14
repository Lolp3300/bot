const Guild = require('../models/guild');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'messageUpdate',
    async execute(oldMessage, newMessage) {
        if (!oldMessage.guild) return;
        if (oldMessage.content === newMessage.content) return; // Pas de changement

        const guildConfig = await Guild.findByPk(oldMessage.guild.id);
        if (!guildConfig || !guildConfig.logChannelId) return;

        const logChannel = oldMessage.guild.channels.cache.get(guildConfig.logChannelId);
        if (!logChannel) return;

        const embed = new EmbedBuilder()
            .setTitle('✏ Message modifié')
            .addFields(
                { name: '📍 Salon', value: `${oldMessage.channel?.name || 'Inconnu'}`, inline: true },
                { name: '👤 Auteur', value: `${oldMessage.author?.tag || 'Inconnu'}`, inline: true },
                { name: '📜 Ancien', value: `${oldMessage.content || '*Vide*'}` },
                { name: '📜 Nouveau', value: `${newMessage.content || '*Vide*'}` }
            )
            .setColor('Yellow')
            .setTimestamp()
            .setFooter({ text: `ID Auteur: ${oldMessage.author?.id || 'Inconnu'}` });

        if (oldMessage.author?.displayAvatarURL()) {
            embed.setAuthor({
                name: oldMessage.author.tag,
                iconURL: oldMessage.author.displayAvatarURL()
            });
        }

        await logChannel.send({ embeds: [embed] });
    }
};
