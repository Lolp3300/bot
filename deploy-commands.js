const fs = require("node:fs");
const path = require("node:path");
const { REST } = require("@discordjs/rest");
const { Routes } = require("discord.js");
const { clientId, guildId, token } = require("./config.json");

// Fonction pour récupérer tous les fichiers de commandes dans le répertoire
function getFiles(dir) {
    const files = fs.readdirSync(dir, {
        withFileTypes: true
    });
    let commandFiles = [];

    for (const file of files) {
        if (file.isDirectory()) {
            commandFiles = [
                ...commandFiles,
                ...getFiles(`${dir}/${file.name}`)
            ];
        } else if (file.name.endsWith(".js")) {
            commandFiles.push(`${dir}/${file.name}`);
        }
    }
    return commandFiles;
}

// Charger toutes les commandes
let commands = [];
const commandFiles = getFiles('./commands');

for (const file of commandFiles) {
    const command = require(file);
    commands.push(command.data.toJSON());
}

const rest = new REST({ version: '10' }).setToken(token);

// Fonction principale pour supprimer puis redéployer les commandes
(async () => {
    try {
        console.log("Suppression des commandes existantes...");

        // Supprimer toutes les commandes globales
        await rest.put(Routes.applicationCommands(clientId), { body: [] });
        console.log("Commandes globales supprimées.");

        // Redéployer les nouvelles commandes
        console.log("Déploiement des nouvelles commandes...");
        await rest.put(Routes.applicationCommands(clientId), { body: commands });
        console.log("Commandes globales enregistrées avec succès.");
    } catch (error) {
        console.error(error);
    }
})();
