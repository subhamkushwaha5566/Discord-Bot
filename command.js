import { REST, Routes, ApplicationCommandOptionType } from "discord.js";
import dotenv from "dotenv";

dotenv.config();

const commands = [
  {
    name: "ping",
    description: "Replies with Pong!",
  },
  {
    name: "ask",
    description: "Ask the AI a question",
    options: [
      {
        name: "question",
        type: ApplicationCommandOptionType.String,
        description: "Your question for the AI",
        required: true,
      },
    ],
  },
];

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("🔄 Refreshing guild commands...");

    // Register commands at guild level
    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log("✅ Slash commands registered successfully!");
  } catch (error) {
    console.error("❌ Error registering commands:", error?.message || error);
  }
})();
