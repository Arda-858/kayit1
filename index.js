// index1.js — Bot 1 (1. satır)
import 'dotenv/config';
import { Client, GatewayIntentBits, Events } from 'discord.js';
import { joinVoiceChannel } from '@discordjs/voice';

// ==== BOT BİLGİLERİ ====
const TOKEN = process.env.TOKEN;
const GUILD_ID = process.env.GUILD_ID;
const VOICE_CHANNEL_ID = process.env.VOICE_CHANNEL_ID;

// ==== 1. SATIR MESAJ DÖNGÜSÜ ====
const MESSAGES = [
  '<a:e1:1429814485090172978> Sunucumuza Hoşgeldiniz',
  '<a:e4:1395130210348699698> Sunucumuza Hoşgeldiniz',
  '<a:e7:1395124067056746669> Kayıt Saati: 13:00 - 01:00',
];

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates],
});

async function updateVoiceStatus(text) {
  await fetch(`https://discord.com/api/v10/channels/${VOICE_CHANNEL_ID}/voice-status`, {
    method: "PUT",
    headers: {
      Authorization: `Bot ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status: text }),
  });
}

client.once(Events.ClientReady, async () => {
  const guild = await client.guilds.fetch(GUILD_ID);

  joinVoiceChannel({
    channelId: VOICE_CHANNEL_ID,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: true,
  });

  let step = 0;

  updateVoiceStatus(MESSAGES[step]);

  setInterval(() => {
    step = (step + 1) % MESSAGES.length;
    updateVoiceStatus(MESSAGES[step]);
  }, 15000);

  console.log("Bot 1 aktif!");
});

client.login(TOKEN);
