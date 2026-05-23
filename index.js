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
    host: '163.5.201.5',         // Your server IP
    port: 14762,                 // Your server port
    username: 'AFKBot247',       // Bot name
    version: '1.20.4',           // Your exact server version
    auth: 'offline'              // Cracked mode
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
