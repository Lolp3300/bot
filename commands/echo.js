const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: echo = new SlashCommandBuilder()
    .setName('echo')
    .setDescription('répete se que tu dit')
    .addStringOption(option => 
        option
            .setName('text')
            .setDescription('le text a dire')
            .setRequired(true)
    ),

    async execute(interaction){
        const text = interaction.options.getString('text');
        interaction.reply(text);
    }
}
