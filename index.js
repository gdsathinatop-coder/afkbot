const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const AFK_CHANNEL_ID = "983169093530161202";
const TIME_LIMIT = 15 * 60 * 1000;

let timers = {};

client.on("voiceStateUpdate", async (oldState, newState) => {
  const member = newState.member;
  if (!newState.channel) return;

  if (!timers[member.id]) {
    timers[member.id] = setTimeout(async () => {
      if (member.voice.channel) {
        const afk = member.guild.channels.cache.get(AFK_CHANNEL_ID);
        if (afk) await member.voice.setChannel(afk);
      }
    }, TIME_LIMIT);
  }
});

client.login(process.env.TOKEN);
