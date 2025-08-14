const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('crée un poll')
    .addStringOption(option => option
        .setName('poll-title')
        .setDescription('title for poll')
        .setMaxLength(50)
        .setRequired(true)
    )
    .addStringOption(option => option
        .setName('option1')
        .setDescription('option 1 de 5')
        .setMaxLength(50)
        .setRequired(true)
    )
    .addStringOption(option => option
        .setName('option2')
        .setDescription('option 2 de 5')
        .setMaxLength(50)
        .setRequired(true)
    )
    .addStringOption(option => option
        .setName('option3')
        .setDescription('option 3 de 5')
        .setMaxLength(50)
    )
    .addStringOption(option => option
        .setName('option4')
        .setDescription('option 4 de 5')
        .setMaxLength(50)
    )
    .addStringOption(option => option
        .setName('option5')
        .setDescription('option 5 de 5')
        .setMaxLength(50)
    ),

    async execute(interaction){
        await interaction.deferReply({ephemeral: true});
        const { channel } = await interaction;
        const options = await interaction.options.data;
        const emojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"];

        let embed = new EmbedBuilder()
            .setTitle(`${options[0].value}`)
            .setColor('Green');

        for(let i = 1; i < options.length; i++){
          let emoji = emojis[i-1];
          let option = options[i];
          embed.addFields(
             {
                name: `${emoji} ${option.value}`,
                value: ' '
             }
            )
        }

        const message = await channel.send({embeds: [embed]});

        for(let i = 1; i < options.length; i++){
          let emoji = emojis[i-1];
          await message.react(emoji);
        }

     await interaction.editReply('sent poll successfully');
    }
}