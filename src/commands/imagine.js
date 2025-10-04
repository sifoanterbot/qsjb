const axios = require('axios');
const fs = require('fs');
const path = require('path');
module.exports = {
  config: {
    name: "imagine",
    aliases: [],
    author: "asta",
    cooldowns: 5,
    permission: 0,
    description: "Generate an image based on a prompt.",
    category: "image",
    usage: "{pn} <prompt>",
  },
  onStart: async ({ message, args, api }) =>  {

    const prompt = args.join(" ");
    const apikey = 'UPoLxyzFM-69vsg';

    if (!prompt) {
      return api.sendMessage("👀 Please provide a prompt.", message.threadID);
    }

    api.sendMessage("⏳ Generating your imagination....", message.threadID, message.messageID);

    try {
      const imagineApiUrl = `https://upol-ai-docs.onrender.com/imagine?prompt=${encodeURIComponent(prompt)}&apikey=${apikey}`;

      const imagineResponse = await axios.get(imagineApiUrl, {
        responseType: "arraybuffer"
      });

      const cacheFolderPath = path.join(__dirname, "cache");
      if (!fs.existsSync(cacheFolderPath)) {
        fs.mkdirSync(cacheFolderPath);
      }
      const imagePath = path.join(cacheFolderPath, `${Date.now()}_generated_image.png`);
      fs.writeFileSync(imagePath, Buffer.from(imagineResponse.data, "binary"));

      const stream = fs.createReadStream(imagePath);
      api.sendMessage({
        body: "",
        attachment: stream
      }, message.threadID, () => {
        fs.unlinkSync(imagePath);
      });
    } catch (error) {
      console.error("Error:", error);
      api.sendMessage("❌ | An error occurred. Please try again later.", message.threadID, message.messageID);
    }
  }
}