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
    host: 'fortunesmpseason3.mcsh.io', // Your server domain
    port: 25565,                       // Default Minecraft port for domain addresses
    username: 'FortuneSMP',            // Your bot name
    version: false,                    // Automatically detects the 26.2 server version
    auth: 'offline'                    // Cracked mode
  });

  // Fires every time the bot finishes logging into the game world
  bot.on('spawn', () => {
    console.log('Bot successfully spawned in the server!');
    
    // Waits 2 seconds after spawning to safely shift gamemode
    setTimeout(() => {
      bot.chat('/gamemode spectator');
      console.log('Sent spectator mode command to the server.');
    }, 2000); 
  });

  // Keeps the bot running if the server crashes or restarts
  bot.on('end', () => {
    console.log('Disconnected from server. Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });

  // Catches and logs errors without crashing your Render web service
  bot.on('error', (err) => {
    console.log('Error encountered:', err);
  });
}

// Launches the bot system
createBot();
