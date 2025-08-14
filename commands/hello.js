const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: hello = new SlashCommandBuilder()
    .setName('hello')
    .setDescription('dit hello a ')
    .addUserOption(option => 
        option
            .setName('user')
            .setDescription('dire allo a')
            .setRequired(false)
    ),

    async execute(interaction){
        const user = interaction.options.getUser('user') || interaction.user;
        interaction.reply(`hello ${user.username}`);
    }
}

