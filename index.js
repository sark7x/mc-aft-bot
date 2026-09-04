const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

// Web portal required by Render so it passes the health check
app.get('/', (req, res) => {
  res.send('Bot Status: Active');
});

// Binds express to the environment port assigned by Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Web portal listening on port ${PORT}`));

function createBot() {
  const bot = mineflayer.createBot({
    host: 'fortunesmpseason3.mcsh.io', // Your new server domain
    port: 25565,                       // Default Minecraft port for domain addresses
    username: 'FortuneSMP',            // Your new bot name
    version: false,                    // Changed to false so Mineflayer auto-detects the 26.2 server version
    auth: 'offline'                    // Cracked mode
  });

  bot.on('spawn', () => {
    console.log('Bot successfully spawned in the server!');
  });

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Error:', err));
}

createBot();
