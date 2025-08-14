
const { EmbedBuilder } = require('discord.js');
const Guild = require('../models/guild');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    const dbGuild = await Guild.findOne({ where: { id: member.guild.id } });
    
    if (dbGuild && dbGuild.welcomechannelId) {
      const welcomeChannel = await member.guild.channels.fetch(dbGuild.welcomechannelId);

      if (welcomeChannel) {
        const embed = new EmbedBuilder()
          .setColor('#0099ff') // Set the color of the embed
          .setTitle('Bienvenue!')
          .setDescription(`Bienvenue sur le serveur, ${member.user}!`)
          .setThumbnail(member.user.displayAvatarURL({ dynamic: true })) // Member's avatar
          .setTimestamp()
          .setFooter({ text: member.guild.name, iconURL: member.guild.iconURL({ dynamic: true }) }); // Footer with server info

        welcomeChannel.send({ embeds: [embed] });
      }
    }
  }
};
