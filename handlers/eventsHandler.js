const fs = require('fs');
const path = require('path');

async function eventsHandler(api, event) {
  const eventsPath = path.join(__dirname, '..', 'src', 'events');
  const eventFiles = fs.readdirSync(eventsPath);

  for (const file of eventFiles) {
    if (file.endsWith('.js')) {
      const eventFunction = require(path.join(eventsPath, file));
      if (eventFunction.eventType === event.logMessageType) {
        await eventFunction.run(api, event);
      }
    }
  }
}

module.exports = eventsHandler;
