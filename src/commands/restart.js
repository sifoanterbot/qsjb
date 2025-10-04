const fs = require('fs');
const path = require('path');
const sqlite = require('../../sqlite.js');

const restartFilePath = path.join(__dirname, '..', '..', 'restart.json');

module.exports = {
  config: {
    name: 'restart',
    description: 'Restart the bot',
    usage: '.restart',
    category: 'utility',
    permission: 1
  },
  run: async ({ api, message, nexusMessage }) => {
    const startTime = Date.now();
    await nexusMessage.reply('🔘Restarting...');
    await new Promise(resolve => setTimeout(resolve, 2000)); //
    const restartData = { timestamp: startTime, threadID: message.threadID, messageID: message.messageID };
    fs.writeFileSync(restartFilePath, JSON.stringify(restartData));
    process.exit(2);
  }
};