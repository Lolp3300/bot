const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: hello = new SlashCommandBuilder()
    .setName('help')
    .setDescription('help menu bot'),

    async execute(interaction){
        const embed = new EmbedBuilder()
          .setTitle('help')
          .setDescription('bot help menu')
          .setColor("Gold")
          .setAuthor({ name: interaction.user.tag, iconURL: interaction.user.displayAvatarURL() })
          .setTimestamp()
          .addFields(
            {
                name: 'commands',
                value: 'echo, ping, help, hello, set-welcome-channel, global-item liste, global-item add(lolp330), global-item remove(lolp330), inventory add(admin) inventory remove(admin), inventory view, poképolo',
                inline: true
            },
          );

        await interaction.reply({
            embeds: [embed],
            ephemeral: false
        })
    }
}