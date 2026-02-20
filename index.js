const { Client, GatewayIntentBits, Events } = require('discord.js');
const axios = require('axios');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const PREFIX = '/';

client.once(Events.ClientReady, (c) => {
    console.log(`✅ Logged in as ${c.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {
    if (!message.content.startsWith(PREFIX) || message.author.bot) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === 'checkcookie') {
        const cookie = args[0];
        if (!cookie) return message.reply("⚠️ Please provide a cookie.");

        try {
            // Validating the cookie with Roblox API
            const response = await axios.get('https://users.roblox.com/v1/users/authenticated', {
                headers: {
                    'Cookie': `.ROBLOSECURITY=${cookie}`
                }
            });

            const { id, name, displayName } = response.data;
            
            message.reply(`✅ **Cookie Valid!**\n**User:** ${displayName} (@${name})\n**ID:** ${id}`);
        } catch (error) {
            message.reply("❌ **Invalid Cookie** or request failed.");
        }
    }
});

client.login(process.env.DISCORD_TOKEN);

