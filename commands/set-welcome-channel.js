const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, channelLink, EmbedBuilder } = require('discord.js');
const Guild = require('../models/guild');

module.exports = {
    data: new SlashCommandBuilder()
    .setName('set-welcome-channel')
    .setDescription('set the welcome channel')
    .addChannelOption(option => option
        .setName('channel')
        .setDescription('salon pour le message de bienvenue')
        .addChannelTypes(ChannelType.GuildText)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),


    async execute(interaction){
        await interaction.deferReply({ephemeral: true});

        const { options, member } = interaction;

        

        const channel = await options.getChannel('channel');
        const [ guild, created ] = await Guild.findOrCreate({ where: { id: await interaction.guild.id } })

        if(!channel) await guild.update({ welcomechannelId: null });
        else await guild.update({ welcomechannelId: channel.id });

        if(!channel) interaction.editReply(`désactive le salon de bienvenue`);
        else interaction.editReply(`set le salon de bienvenue a ${channel}`);
    }
}
