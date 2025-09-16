import { Client, Events, GatewayIntentBits } from "discord.js";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("pong!!");
  }

  if (interaction.commandName === "ask") {
    const question = interaction.options.getString("question");
    await interaction.deferReply();

    try {
      const response = await fetch(
        "https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-beta",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.HF_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: question,
          }),
        }
      );

      const text = await response.text(); // Get raw response first
      console.log("🔍 Raw Hugging Face response:", text);

      let data;
      try {
        data = JSON.parse(text); // Try to parse JSON
      } catch {
        return interaction.editReply("⚠️ Hugging Face did not return valid JSON.");
      }

      if (data.error) {
        await interaction.editReply("⚠️ AI error: " + data.error);
      } else {
        // some models return array, some return dict
        const aiResponse =
          data[0]?.generated_text || data.generated_text || "⚠️ No response from AI";
        await interaction.editReply(aiResponse);
      }
    } catch (error) {
      console.error("❌ Hugging Face API error:", error);
      await interaction.editReply("⚠️ Failed to get response from AI.");
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
